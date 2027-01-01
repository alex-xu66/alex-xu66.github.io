# HallEffect60

A 60% keyboard with analog key sensing and individually addressable RGB lighting. The PCB layout is in progress.

[Explore the interactive keyboard](https://alex-xu66.github.io/#keyboard) · [Schematic PDF](../HallEffect60.pdf) · [Bill of materials](../HallEffect60-BOM.csv)

## How a key press is measured

A magnet travels with each switch stem. Its movement changes the magnetic field at a DRV5055 Hall sensor. Nine analog multiplexers share the controller’s analog inputs across 68 sensors. An AT32F405 reads the signals, and 68 SK6812MINI-E LEDs provide per-key lighting.

## My contribution

I adapted [peppapighs’ HE60](https://github.com/peppapighs/HE60) in KiCad, organized the schematic into numbered sections and documented the 469-component bill of materials. The original HE60 designers created the underlying circuit. My schematic annotations preserve the electrical connections.

This page shares the schematic and parts list for design review. [Open the original HallEffect60 repository](https://github.com/alex-xu66/hall-effect-60-keyboard) for the editable KiCad project and libraries.

