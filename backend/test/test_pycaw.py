from pycaw.pycaw import AudioUtilities

devices = AudioUtilities.GetAllDevices()

print(devices)

print(type(devices))

print()

for d in devices:

    print(type(d))

    print(dir(d))

    break