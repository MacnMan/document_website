---
id: macray-cus-x1-4g-lte-ultrasonic-level-sensor
title: "MacRay CUS X1 4G LTE Ultrasonic Level Sensor"
sidebar_label: "Ultrasonic Level Sensor"
sidebar_position: 6
description: "MacRay CUS X1 is a 4G LTE ultrasonic level sensor for tanks, sewers and flood points up to 4.5 m. DC or solar powered, with no gateway needed."
keywords:
  - 4g ultrasonic level sensor
  - 4g lte ultrasonic sensor
  - cellular ultrasonic level sensor
  - 4g water level sensor
  - 4g tank level monitoring sensor
  - solar powered water level sensor
  - sim based water level sensor
  - 4g sewer level monitoring
  - 4g flood level sensor
  - ultrasonic level sensor without gateway
  - mqtt ultrasonic level sensor
  - macnman 4g ultrasonic sensor
---

# MacRay CUS X1 4G LTE Ultrasonic Level Sensor Datasheet

## Product Overview

**MacRay CUS X1** is an industrial **4G LTE ultrasonic level sensor** for tanks, manholes, sumps, drains and reservoirs. It measures the distance to a liquid or solid surface from **3 cm to 450 cm** without touching it, and sends the reading **directly to your server over the mobile network**.

There is no gateway to install and no site Wi-Fi to depend on. Each sensor carries its own **nano SIM** and connects over **4G LTE Cat 1**, so it suits single points and sites that are spread far apart: a rural water tank, a roadside storm drain or an unmanned pump station.

Readings go out over **MQTT or HTTPS** at a fixed interval, when a level crosses a limit you set, or in batches. The sensor also logs up to **30,000 records** on the device. It is set up from a phone with the **Macnman Maya app** over BLE, and its settings can be changed later from the server.

MacRay CUS X1 comes in two power variants: one runs from an external **9–36 V DC** supply, and the **solar-operated** one from a **20 W solar panel with an 8000 mAh rechargeable battery**, for points with no mains or DC power. Both use the same compact 96 × 96 × 28 mm enclosure and ultrasonic sensor as the [MacRay LUS X1 LoRaWAN ultrasonic level sensor](/product/lorawan/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one).

| ![MacRay CUS X1 4G LTE ultrasonic level sensor front view](/img/lorawan/macray/macray-lu4-front-view.webp) | ![MacRay CUS X1 4G LTE ultrasonic level sensor side profile](/img/lorawan/macray/macray-lu4-back-connector-view.webp) |
|--------------------------------|--------------------------------|
| ![MacRay CUS X1 4G LTE ultrasonic level sensor mounting slots and screw points](/img/lorawan/macray/macray-lu4-installation-view.webp) | ![MacRay CUS X1 4G LTE ultrasonic level sensor angled view](/img/lorawan/macray/macray-lu4-side-view.webp) |

---

## Download Center

<div className="icon-card-grid">
  <a href="/docs/downloads/macray-cus-x1-4g-lte-ultrasonic-level-sensor-datasheet.pdf" 
  className="icon-card">
    <div className="icon">📂</div>  
    <div>
      <strong>Download Datasheet</strong>
      <p>Download the PDF version of the datasheet.</p>
    </div>
  </a>
  <a href="/docs/lorawan/sensors-lorawan/macray-ultrasoni-v1/macsync-lwt1-beam-patterns" 
  className="icon-card">
    <div className="icon">📝</div>
    <div>
      <strong>Beam Pattern</strong>
      <p>See the detection area of the ultrasonic sensor before you mount it.</p>
    </div>
  </a>
</div>

---

## Key Features

<div className="reusable-feature-grid">

<div className="reusable-feature-card">
  <strong>Direct to Cloud over 4G LTE</strong>
  Sends level readings straight to your server over the mobile network. No LoRaWAN gateway, Wi-Fi or Ethernet is needed at the site.
</div>

<div className="reusable-feature-card">
  <strong>Non-Contact Ultrasonic Measurement</strong>
  Measures from 3 cm to 450 cm at 0.1 cm resolution without touching the liquid or solid.
</div>

<div className="reusable-feature-card">
  <strong>Threshold Alerts</strong>
  Set a high or low level and the sensor reports when it is crossed, instead of waiting for the next interval.
</div>

<div className="reusable-feature-card">
  <strong>Solar-Operated Variant</strong>
  A 20 W solar panel charges an 8000 mAh battery, so the sensor can work at sites with no power supply at all.
</div>

<div className="reusable-feature-card">
  <strong>9–36 V DC Variant</strong>
  Runs from an external DC supply at pump stations, plants and other sites where power is already available.
</div>

<div className="reusable-feature-card">
  <strong>30,000 Records On-Board</strong>
  Readings are logged on the device as well as sent to the server.
</div>

<div className="reusable-feature-card">
  <strong>Works with Your Platform</strong>
  MQTT and HTTPS to AWS IoT Core, Azure IoT Hub, ThingsBoard, Ubidots, Datacake, TagoIO, Blynk or your own server.
</div>

<div className="reusable-feature-card">
  <strong>BLE Setup with the Maya App</strong>
  Set the server, reporting interval and alert levels from an Android phone, standing next to the device.
</div>

<div className="reusable-feature-card">
  <strong>Remote Configuration</strong>
  Change settings later with JSON commands from the server, without a site visit.
</div>

<div className="reusable-feature-card">
  <strong>Compact Industrial Enclosure</strong>
  A 96 × 96 × 28 mm glass-filled nylon housing with an IP67 sensor head, rated from -40°C to +80°C.
</div>

</div>

---

## Suited Applications

<div className="reusable-feature-grid">

<div className="reusable-feature-card">
  <strong>Water Tanks &amp; Reservoirs</strong>
  Overhead tanks, underground sumps and reservoirs spread across sites that share no common network.
</div>

<div className="reusable-feature-card">
  <strong>Sewer, Manhole &amp; Drainage Monitoring</strong>
  Overflow, blockage and surcharge detection in drainage networks, where running a gateway to every point is impractical.
</div>

<div className="reusable-feature-card">
  <strong>Flood &amp; Stormwater Warning</strong>
  Rising levels in storm drains, canals and flood-prone roads, reported as soon as a limit is crossed.
</div>

<div className="reusable-feature-card">
  <strong>Wastewater &amp; Effluent Plants</strong>
  Level in equalization tanks, sludge pits and lift stations, sent directly to the plant or utility dashboard.
</div>

<div className="reusable-feature-card">
  <strong>Remote Pump Stations</strong>
  Sump and source levels at unmanned pumping stations, on the station’s own DC supply or on solar.
</div>

<div className="reusable-feature-card">
  <strong>Agriculture &amp; Irrigation</strong>
  Farm ponds, storage tanks and irrigation channels beyond the reach of farm Wi-Fi and mains power, using the solar variant.
</div>

<div className="reusable-feature-card">
  <strong>Industrial Liquid Storage</strong>
  Level in process and storage tanks within the 4.5 m range, for refill planning and overflow protection.
</div>

<div className="reusable-feature-card">
  <strong>Multi-Site Rollouts</strong>
  One sensor and one SIM per location, with every site reporting to the same cloud dashboard.
</div>

</div>

---

## Technical Specifications

<div class="device-config-section">
  <div class="device-config-title">General Specifications</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Model</div>
      <div class="device-config-right">MacRay CUS X1</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Product Brand</div>
      <div class="device-config-right">Macnman Technologies Pvt Ltd</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Device Type</div>
      <div class="device-config-right">4G LTE ultrasonic level and distance sensor</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Ultrasonic Level Measurement</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Measurement Range</div>
      <div class="device-config-right">3 – 450 cm</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Blind Zone Distance</div>
      <div class="device-config-right">3 cm</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Resolution</div>
      <div class="device-config-right">0.1 cm</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Response Time (Sensor)</div>
      <div class="device-config-right">100 ms</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Center Frequency</div>
      <div class="device-config-right">40 kHz ± 1 kHz</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Sensing Angle</div>
      <div class="device-config-right">60°</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Protection Rating (Sensor)</div>
      <div class="device-config-right">IP67</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Cellular Connectivity</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Network Technology</div>
      <div class="device-config-right">4G LTE (Cat 1)</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Communication Module</div>
      <div class="device-config-right">Quectel EC200 Series</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Supported LTE Bands</div>
      <div class="device-config-right">B1 / B3 / B5 / B8 / B40 / B41 (region dependent)</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Tx Power</div>
      <div class="device-config-right">Up to +23 dBm</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Receiver Sensitivity</div>
      <div class="device-config-right">Up to -100 dBm (typical)</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">SIM Support</div>
      <div class="device-config-right">Nano SIM</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Gateway Required</div>
      <div class="device-config-right">No</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Cloud &amp; Protocols</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Cloud Protocols</div>
      <div class="device-config-right">MQTT / HTTPS</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Supported Platforms</div>
      <div class="device-config-right">AWS IoT Core, Microsoft Azure IoT Hub, ThingsBoard, Ubidots, Datacake, TagoIO, Blynk, custom cloud via MQTT / HTTPS</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Data Reporting</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Uplink Modes</div>
      <div class="device-config-right">Time based / Threshold based / Sampling based</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Data Transmission</div>
      <div class="device-config-right">Configurable reporting interval with event-based alerts</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Stored Records</div>
      <div class="device-config-right">30,000 records</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Device Management</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Configuration Method</div>
      <div class="device-config-right">Via Macnman Maya Android App</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Local Configuration</div>
      <div class="device-config-right">BLE-based local configuration and diagnostics</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Remote Configuration</div>
      <div class="device-config-right">JSON format data from the server</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Status LED</div>
      <div class="device-config-right">1 × internal multi-color LED</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">LED Status</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Solid Blue</div>
      <div class="device-config-right">Device connected to the Maya App</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Flashing Blue</div>
      <div class="device-config-right">OTA (over-the-air) update in progress</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Slow Blinking Green</div>
      <div class="device-config-right">Attempting to connect to the network</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Single Red Blink</div>
      <div class="device-config-right">A device parameter is being modified</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">DC Power Option</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Power Source</div>
      <div class="device-config-right">External DC supply</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Input Voltage Range</div>
      <div class="device-config-right">9–36 V DC</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Solar Option</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Solar Panel</div>
      <div class="device-config-right">20 W high-efficiency solar panel</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Rechargeable Battery</div>
      <div class="device-config-right">8000 mAh solar rechargeable battery</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Physical Characteristics</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Dimensions</div>
      <div class="device-config-right">96 mm × 96 mm × 28 mm</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Operating Temperature</div>
      <div class="device-config-right">-40°C to +80°C</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Humidity Range</div>
      <div class="device-config-right">0% to 100% RH (non-condensing)</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Ingress Protection</div>
      <div class="device-config-right">IP55 enclosure, IP67 sensor head</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Housing Material</div>
      <div class="device-config-right">Glass-filled nylon</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">Color</div>
      <div class="device-config-right">Black</div>
    </div>
    <div class="device-config-row shaded">
      <div class="device-config-left">Mounting Options</div>
      <div class="device-config-right">Pole mount / wall mount</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Security</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">Firmware Protection</div>
      <div class="device-config-right">Secure boot and signed OTA updates</div>
    </div>
  </div>
</div>

---

<div class="device-config-section">
  <div class="device-config-title">Certifications &amp; Compliance</div>
  <div class="device-config-table">
    <div class="device-config-row shaded">
      <div class="device-config-left">WPC</div>
      <div class="device-config-right">Compliant</div>
    </div>
    <div class="device-config-row">
      <div class="device-config-left">RoHS</div>
      <div class="device-config-right">Conforms to RoHS directive</div>
    </div>
  </div>
</div>

---

## 4G, Wi-Fi or LoRaWAN?

Macnman builds this ultrasonic level sensor for three networks. The measuring range is the same on all three, so choose by what is available at the site.

| Compare | MacRay CUS X1 (4G LTE) | [MacRay-WU4 (Wi-Fi)](/product/wifi/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one) | [MacRay LUS X1 (LoRaWAN)](/product/lorawan/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one) |
|---|---|---|---|
| Network it needs | 4G LTE coverage and a nano SIM | A Wi-Fi access point | A LoRaWAN gateway |
| Route to your platform | Direct, over MQTT or HTTPS | Direct, over MQTT, HTTP or HTTPS | Through a LoRaWAN network server |
| Power | External 9–36 V DC, or 20 W solar with an 8000 mAh battery | Battery or external supply | Battery (8 Ah) |
| Measuring range | 3 – 450 cm | 3 – 450 cm | 3 – 450 cm |
| Choose it when | Sites are far apart and have no network of their own | The tank or pit is inside Wi-Fi coverage | Many sensors share one area, or there is no power at the point |

---

## Installation Notes

1. **Check the mobile signal first.** Test 4G coverage at the exact mounting point. Signal inside a manhole or a metal tank can be much weaker than above ground.
2. **Point the sensor straight down at the surface.** Mount it on a wall or pole bracket, or through the slots and screw holes in the enclosure.
3. **Leave room for the blind zone.** Keep the sensor at least 3 cm above the highest level you expect.
4. **Keep the beam clear.** The sensing angle is 60°, so pipes, ladders and tank walls close to the sensor can reflect the signal before the surface does.
5. **Place the solar panel (solar variant).** Mount the panel where it gets direct sun for most of the day, above any flood level.
6. **Set it up in the Maya app.** Enter the server details, reporting interval and alert levels, then confirm that the first reading reaches your platform.

---

## MacRay CUS X1 Variants

<table className="parameter-table">
  <thead>
    <tr>
      <th>Variant Name</th>
      <th>Power Source</th>
      <th>Communication</th>
      <th>Ideal For</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>MacRay-C-UL-PS-X1</td>
      <td>External 9–36 V DC</td>
      <td>4G LTE</td>
      <td>Tanks, sewers, plants and pump stations where DC power is available</td>
    </tr>
    <tr>
      <td>MacRay-C-UL-SS-X1</td>
      <td>20 W Solar + 8000 mAh Rechargeable Battery</td>
      <td>4G LTE</td>
      <td>Reservoirs, canals, storm drains, farm ponds and flood-warning points with no power supply</td>
    </tr>
  </tbody>
</table>

---

## What's in the Box?
Make sure the box contains the following items before installation.

- MacRay CUS X1 Sensor
- Mounting Clip *
- Mounting Screws
- User Manual
- Warranty Card
- IP68 Cable Extender *
- Power Adapter *

![What's in the box: MacRay CUS X1 package contents](/img/lorawan/macray/macray-lorawan-what-is-in-the-box.svg)

:::note

Accessories marked with (*) must be purchased separately and may not be included in the box.

:::

---

## MacRay CUS X1 Dimensions

The sensor enclosure measures **96 mm × 96 mm × 28 mm**. The solar panel of the solar variant is not included in these dimensions.

![MacRay CUS X1 4G LTE ultrasonic level sensor dimensions drawing, 96 × 96 × 28 mm](/img/lorawan/macray/macray-lus-x1-lorawan-ultrasonic-level-sensor-dimensions.webp)

## Frequently Asked Questions

### What is the MacRay CUS X1 used for?

MacRay CUS X1 is a 4G LTE ultrasonic level sensor. It measures the distance to a liquid or solid surface without contact and sends the level to the cloud over the mobile network. Typical applications include water tanks and reservoirs, sewer and manhole monitoring, flood warning, wastewater plants, remote pump stations and irrigation.

### What is the measuring range of the MacRay CUS X1?

It measures from 3 cm to 450 cm at 0.1 cm resolution. Levels closer than the 3 cm blind zone cannot be measured, so mount the sensor at least that far above the highest level.

### Does the MacRay CUS X1 need a gateway or Wi-Fi?

No. It connects directly to the mobile network with a nano SIM and sends data to your server over MQTT or HTTPS. It needs 4G LTE coverage at the installation point and an active data plan.

### Which cellular networks does the MacRay CUS X1 support?

It uses a Quectel EC200 Series module for 4G LTE Cat 1. Supported LTE bands are B1, B3, B5, B8, B40 and B41, depending on region. It is a 4G-only device and does not fall back to 2G or 3G, so check that your SIM operator has 4G coverage at the site.

### How is the MacRay CUS X1 powered?

There are two variants. The DC variant runs from an external 9–36 V DC supply. The solar variant runs from a 20 W solar panel with an 8000 mAh rechargeable battery. For an ultrasonic sensor on a non-rechargeable battery, use the MacRay LUS X1 on LoRaWAN.

### Can the MacRay CUS X1 work without mains power?

Yes. The solar-operated variant, MacRay-C-UL-SS-X1, needs no mains or DC supply. Mount its panel in full sun, clear of shade from trees and walls. A longer reporting interval uses less energy, which helps in long cloudy periods.

### Which cloud platforms does the MacRay CUS X1 work with?

Any platform that accepts MQTT or HTTPS, including AWS IoT Core, Microsoft Azure IoT Hub, ThingsBoard, Ubidots, Datacake, TagoIO, Blynk and private servers.

### Can the MacRay CUS X1 send an alert when a tank is full or empty?

Yes. In threshold mode it reports as soon as the level crosses the high or low limit you set. Your platform then turns that message into an SMS, email or pump command.

### How is the MacRay CUS X1 configured?

With the Macnman Maya Android app over Bluetooth Low Energy (BLE). Settings can also be changed later with JSON data sent from the server.

### What is the IP rating and operating temperature of the MacRay CUS X1?

The sensor head is rated IP67 and the enclosure IP55. The operating temperature range is -40°C to +80°C, with humidity from 0% to 100% RH (non-condensing).

## Related Products and Resources

- Same sensor on other networks: [MacRay LUS X1 LoRaWAN ultrasonic level sensor](/product/lorawan/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one) and [MacRay-WU4 Wi-Fi ultrasonic level sensor](/product/wifi/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one)
- Related 4G datasheets: [MCTH10 4G LTE cellular temperature and humidity sensor](/product/cellular/sensors/mcth10), [MacSync CX1 4G LTE cellular data logger](/product/cellular/gateways/macsync-cx1-datasheet), [MacSet CX1 4G LTE cellular relay controller](/product/cellular/gateways/macset-cx1-datasheet)
- Help: [Warranty terms and conditions](/help/macnman-standard-warranty-terms-and-conditions) and [contact Macnman support](/help/help)
