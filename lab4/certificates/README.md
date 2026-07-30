# Certificates (not included)

AWS IoT device certificates and private keys are intentionally excluded from this repository.

To run the lab4 emulator clients, create your own AWS IoT things and place the files here in this layout:

```
certificates/
├── CA_file/
│   └── AmazonRootCA1.pem
└── deviceN/                  # one folder per emulated device
    ├── certificate.pem.crt
    ├── private.pem.key
    └── public.pem.key
```

Also update `clientEndPoint` in the emulator scripts to your own AWS IoT endpoint.
