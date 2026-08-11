#include <stdio.h>
#include <string.h>
#include "crypto.h"

int processFile(const char *inputPath,
                const char *outputPath,
                const char *passkey)
{
    FILE *inputFile = fopen(inputPath, "rb");

    if (inputFile == NULL)
    {
        printf("[ERROR] Could not find file: %s\n", inputPath);
        return 1;
    }

    FILE *outputFile = fopen(outputPath, "wb");

    if (outputFile == NULL)
    {
        printf("[ERROR] Could not create file: %s\n", outputPath);
        fclose(inputFile);
        return 2;
    }

    int currentByte;
    int keyLength = strlen(passkey);
    int keyIndex = 0;

    printf("Processing file...\n");

    while ((currentByte = fgetc(inputFile)) != EOF)
    {
        int scrambledByte = currentByte ^ passkey[keyIndex];

        fputc(scrambledByte, outputFile);

        keyIndex = (keyIndex + 1) % keyLength;
    }

    fclose(inputFile);
    fclose(outputFile);

    printf("[SUCCESS] Operation complete!\n");

    return 0;
}