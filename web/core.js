  // ---------- XOR engine for web ----------
  async function deriveKeystream(password, length) {
    const enc = new TextEncoder();
    const baseKey = enc.encode(password);
    const keystream = new Uint8Array(length);
    let block = 0;
    let offset = 0;
    while (offset < length) {
      const blockInput = new Uint8Array(baseKey.length + 4);
      blockInput.set(baseKey, 0);
      blockInput[baseKey.length] = (block >>> 24) & 0xff;
      blockInput[baseKey.length + 1] = (block >>> 16) & 0xff;
      blockInput[baseKey.length + 2] = (block >>> 8) & 0xff;
      blockInput[baseKey.length + 3] = block & 0xff;
      const hashBuf = await crypto.subtle.digest("SHA-256", blockInput);
      const hashArr = new Uint8Array(hashBuf);
      const chunk = Math.min(hashArr.length, length - offset);
      keystream.set(hashArr.subarray(0, chunk), offset);
      offset += chunk;
      block++;
    }
    return keystream;
  }

  async function xorFile(file, pass) {
    const buf = new Uint8Array(await file.arrayBuffer());
    setProgress(35);
    const keystream = await deriveKeystream(pass, buf.length);
    setProgress(70);
    const out = new Uint8Array(buf.length);
    for (let i = 0; i < buf.length; i++) {
      out[i] = buf[i] ^ keystream[i];
    }
    setProgress(95);
    return out;
  }

  async function writeOutput(bytes, filename) {
    if (outputHandle) {
      try {
        const fileHandle = await outputHandle.getFileHandle(filename, {
          create: true,
        });
        const writable = await fileHandle.createWritable();
        await writable.write(bytes);
        await writable.close();
        return true;
      } catch (err) {
        // fall through to download
      }
    }
    const blob = new Blob([bytes]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  }