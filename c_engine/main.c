#include <stdio.h>
#include "crypto.h"

int main(int argc, char *argv[])
{
    if (argc != 4)
    {
        printf("=====================================\n");
        printf("ByteLock XOR File Encryptor\n");
        printf("=====================================\n\n");

        printf("Usage:\n");
        printf("ByteLock.exe <input> <output> <password>\n");

        return 1;
    }

    return processFile(
        argv[1],
        argv[2],
        argv[3]
    );
}