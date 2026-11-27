import Link from "@docusaurus/Link";
import React, { useState, useEffect, useRef } from "react";
import { ROUTES } from "../../lib/routes";
import {
  FiShoppingBag,
  FiHeadphones,
  FiChevronLeft,
  FiChevronRight,
  FiSmartphone,
  FiHome,
  FiWifi,
  FiBluetooth,
  FiPackage,
  FiSettings,
  FiGrid
} from "react-icons/fi";
import { ArrowDownUp, CircuitBoard, Radio } from "lucide-react";

const data = {
  products: [
    {
      id: 1,
      name: "RS485 to LoRaWAN® Datalogger",
      description: "MacSync-LX-PO/BO",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/macsync-std-img.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Dataloggers",
      learnMore: ROUTES.analog_to_lorawan_converter_macsync_std,
    },
    {
      id: 2,
      name: "LoRaWAN Relay Controller",
      description: "MacSet-LX1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/macset-logo-gen-two.webp",
      category: "Controllers",
      technology: "LoRaWAN",
      subCategory: "Relay Controllers",
      learnMore: ROUTES.lorawan_remote_automation_controller_macset_x_one,
    },
    {
      id: 3,
      name: "LoRaWAN Ultrasonic Sensor",
      description: "MacRay-LU4",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/lorawan-ultrasonic-sensor-logo-flat.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Ultrasonic Sensors",
      learnMore: ROUTES.lorawan_ultrasonic_sensor_macray_lufour,
    },
    {
      id: 18,
      name: "LoRaWAN Outdoor Gateway",
      description: "MacLink Gen-2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/lorawan-outdoor-gateway-logo.webp",
      category: "Gateways",
      technology: "LoRaWAN",
      subCategory: "Outdoor Gateways",
      learnMore: ROUTES.outdoor_lorawan_gateway_maclink_gen_two,
    },
    {
      id: 19,
      name: "Indoor LoRaWAN Gateway",
      description: "Setu-X1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/lorawan-indoor-gateway-setu-logo.webp",
      category: "Gateways",
      technology: "LoRaWAN",
      subCategory: "Indoor Gateways",
      learnMore: ROUTES.indoor_lorawan_gateway_setu_x_one,
    },
    {
      id: 20,
      name: "UWB LoRaWAN Tracker",
      description: "MacTag Gen-2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/uwb-tag-three-macnman.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Trackers",
      learnMore: "/product/lorawan/gateways/fire-guard-single-channel-lora-gateway-for-firedatasheet",
    },
    {
      id: 4,
      name: "LoRaWAN Weather Station",
      description: "MacSync-LWSX6",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Industrial"],
      image: "/docs/img/devices/macnman-lorawan-weather-station-six-in-one.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Weather Stations",
      learnMore: "/product/lorawan/sensors/weather-stations/macsync-l-five-in-one-weather-station-x-five",
    },
    {
      id: 5,
      name: "LoRaWAN ToF Sensor",
      description: "MacRay-ToFXx",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/lorawan-time-of-flight-sensor-macnman.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Time of Flight",
      learnMore: "/product/lorawan/sensors/level-sensors/macray-ltof-lorawan-time-of-flight-sensor",
    },
    {
      id: 6,
      name: "LoRaWAN Temperature & Humidity Sensor",
      description: "MacSync-L-T1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["Hot"],
      image: "/docs/img/devices/macnman-lorawan-temperature-humidity-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/lorawan/sensors/temperature/macsync-lts-x1-datasheet",
    },
    {
      id: 7,
      name: "LoRaWAN CO2 Sensor",
      description: "MacSync-LCO2X1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-carbon-sensor-one.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "CO2 Sensors",
      learnMore: "/product/lorawan/sensors/environmental-sensors/macsync-l-co2-xx-datasheet",
    },
    {
      id: 8,
      name: "LoRaWAN/LoRa Module",
      description: "MAC32WLE5",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/lora-module-macnman-version-one.webp",
      category: "Modules",
      technology: "LoRaWAN",
      subCategory: "Communication Modules",
      learnMore: "/modules/lora-modules/MAC32WLE5/introduction",
    },
    {
      id: 9,
      name: "LoRaWAN + Ble Module",
      description: "MAC32WBLE5",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/lorable-module-macnman-version-one.webp",
      category: "Modules",
      technology: "LoRaWAN",
      subCategory: "Combo Modules",
      learnMore: "/modules/lora-modules/mac32wble5/introduction",
    },
    {
      id: 10,
      name: "WiFi + Ble Module",
      description: "MAC5347002",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/wifi-ble-esp-module-macnman-version-one.webp",
      category: "Modules",
      technology: "Wi-Fi",
      subCategory: "Combo Modules",
      learnMore: ROUTES.HOME,
    },
    {
      id: 11,
      name: "Ble Module",
      description: "MAC52810",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/module-two-logo.webp",
      category: "Modules",
      technology: "BLE",
      subCategory: "Communication Modules",
      learnMore: ROUTES.ble_module_mac52810,
    },
    {
      id: 12,
      name: "WiFi + Ble Module",
      description: "MAC5340-E",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/module-three-logo.webp",
      category: "Modules",
      technology: "Wi-Fi",
      subCategory: "Combo Modules",
      learnMore: ROUTES.HOME,
    },
    {
      id: 13,
      name: "LoRaWAN Noise Sensor",
      description: "MacSync-LNX1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-noise-sensor-one.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Noise Sensors",
      learnMore: "/product/lorawan/sensors/other-sensors/macsync-l-n-x-one-sound-level-sensor",
    },
    {
      id: 14,
      name: "LoRaWAN Soil Sensor",
      description: "MacSync-LSSX7",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-soil-sensor-temp-humidity-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Soil Sensors",
      learnMore: "/product/lorawan/sensors/soil-sensors/macsync-l-seven-in-one-soil-sensor",
    },
    {
      id: 15,
      name: "LoRaWAN Ultrasonic Sensor",
      description: "MacSync-L7",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-ultrasonic-sensor-logo-flat.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Ultrasonic Sensors",
      learnMore: "/product/lorawan/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one",
    },
    {
      id: 16,
      name: "LoRaWAN Parking Sensor",
      description: "ParkNode Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-parking-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Parking Sensors",
      learnMore: "/product/lorawan/sensors/other-sensors/parknode-gen-one-lorawan-parking-sensor",
    },
    {
      id: 17,
      name: "LoRaWAN RTD Sensor",
      description: "MacSync-LRTDXx",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-rtd-sensor-for-accurate-temperature-monitoring.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/lorawan/sensors/temperature/macsync-lorawan-rtd-sensor-x-series",
    },
    {
      id: 21,
      name: "LoRaWAN Pressure Sensor",
      description: "MacSync-LPX1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macsync-pressure-sensor-logo-gen-one.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Pressure Sensors",
      learnMore: "/product/lorawan/sensors/pressure-sensors/macsync-lps-xx-lorawan-pressure-sensor",
    },
    {
      id: 22,
      name: "LoRaWAN Weather Station",
      description: "MacSync-LWSX5",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-weather-station-six-in-one.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Weather Stations",
      learnMore: "/product/lorawan/sensors/weather-stations/macsync-l-six-in-one-weather-station-x-six",
    },
    {
      id: 23,
      name: "BLE Relay Controller",
      description: "Mini Doer Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/alarm-schedular-using-ble.webp",
      category: "Controllers",
      technology: "BLE",
      subCategory: "Relay Controllers",
      learnMore: "/product/custom/custom-products/mini-ble-wifi-relay-controller",
    },
    {
      id: 24,
      name: "RS485 to Cloud LTE Gateway",
      description: "MacConnect X1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/cellular-gateway.-gen-v-two.webp",
      category: "Gateways",
      technology: "Cellular",
      subCategory: "Cellular Gateways",
      learnMore: ROUTES.HOME,
    },
    {
      id: 25,
      name: "Single-Channel LoRaWAN Gateway",
      description: "IndiLoRa Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/wifi-gateway-with-lte.webp",
      category: "Gateways",
      technology: "LoRaWAN",
      subCategory: "Single-Channel Gateways",
      learnMore: "/product/lorawan/gateways/indilora-single-channel-datasheet",
    },
    {
      id: 26,
      name: "Local Relay Controller",
      description: "AutoCore Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/autocore-automation-unit-one.webp",
      category: "Controllers",
      technology: "LoRaWAN",
      subCategory: "Relay Controllers",
      learnMore: ROUTES.HOME,
    },
    {
      id: 27,
      name: "LoRaWAN Vibration Sensor",
      description: "VibeIQ Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/vibeiq-lorawan-viberation-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Vibration Sensors",
      learnMore: "/",
    },
    {
      id: 28,
      name: "Fire System Controller",
      description: "FireGuard Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/wifi-gateway-gen-two.webp",
      category: "Controllers",
      technology: "LoRaWAN",
      subCategory: "Fire System Controllers",
      learnMore: "/product/lorawan/gateways/fire-guard-single-channel-lora-gateway-for-firedatasheet",
    },
    {
      id: 29,
      name: "UWB RTLS Tag",
      description: "MacTag-4",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/uwb-tag-three-macnman.webp",
      category: "Sensors",
      technology: "BLE",
      subCategory: "Trackers",
      learnMore: ROUTES.HOME,
    },
    {
      id: 30,
      name: "Industrial UWB RTLS Tag",
      description: "MacTag-3",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/uwb-tag-mactag-four.webp",
      category: "Sensors",
      technology: "BLE",
      subCategory: "Trackers",
      learnMore: ROUTES.HOME,
    },
    {
      id: 31,
      name: "RS232 to LoRaWAN Converter",
      description: "MacConnect-LX2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/rstwo-to-wifi-converter.webp",
      category: "Modules",
      technology: "LoRaWAN",
      subCategory: "Converters",
      learnMore: ROUTES.HOME,
    },
    {
      id: 32,
      name: "LoRaWAN Current Measurement Sensor.",
      description: "AmpSense LCTX3",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/current-transformer-unit-xone.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Current Sensors",
      learnMore: ROUTES.HOME,
    },
    {
      id: 33,
      name: "LoRaWAN Indoor Air Quality Sensor",
      description: "AirSense Gen-2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/indoor-lorawan-aqi-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Air Quality Sensors",
      learnMore: ROUTES.HOME,
    },
    {
      id: 34,
      name: "LoRaWAN Ultrasonic Sensor",
      description: "MegaTough LX7",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/long-range-lorawan-ultrasoni-sensor-megtough-x-two.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Ultrasonic Sensors",
      learnMore: ROUTES.HOME,
    },
    {
      id: 35,
      name: "Washroom Odor Sensor",
      description: "AirSense WX5 Gen-1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-aqi-sensor-washroom-htos.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Air Quality Sensors",
      learnMore: ROUTES.HOME,
    },
    {
      id: 46,
      name: "Retrofit Gas Sensor Module",
      description: "LoRaWAN Gas Module X2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-gas-sensor-retrofit-module.webp",
      category: "Modules",
      technology: "LoRaWAN",
      subCategory: "Communication Modules",
      learnMore: ROUTES.HOME,
    },
    {
      id: 36,
      name: "LoRaWAN Rainfall Sensor",
      description: "MacSync-LRX1",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-rain-meter-macnman.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Weather Stations",
      learnMore: "/product/lorawan/sensors/weather-stations/macsync-l-optical-rainfall-sensor",
    },
    {
      id: 38,
      name: "Sigle Channel LoRa Gateway",
      description: "Setu SCX",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-single-channel-gateway-setu-sd.webp",
      category: "Gateways",
      technology: "LoRaWAN",
      subCategory: "Single-Channel Gateways",
      learnMore: "/product/lorawan/gateways/setu-scx-single-channel-datasheet",
    },
    {
      id: 39,
      name: "LoRaWAN Soil Ph Sensor",
      description: "MacSync-LSX2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/lorawan-soil-ph-sensor-macnman.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Soil Sensors",
      learnMore: "/product/lorawan/sensors/soil-sensors/macsync-l-soil-ph-sensor-datasheet",
    },
    {
      id: 40,
      name: "BLE Temperature & Humidity Sensor",
      description: "Ble Tag3",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-ble-temperature-humidity-sensor-tag.webp",
      category: "Sensors",
      technology: "BLE",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/ble/ble-trackers/ble-tag-three",
    },
    {
      id: 41,
      name: "Ble Door Open/Close Sensor",
      description: "Ble DoorTag X2",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-door-open-close-sensor.webp",
      category: "Sensors",
      technology: "BLE",
      subCategory: "Security Sensors",
      learnMore: ROUTES.HOME,
    },
    {
      id: 43,
      name: "Soil Temperature & Moisture Sensor",
      description: "MacSync-LSX3",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-soil-sensor-temp-humidity-sensor.webp",
      category: "Sensors",
      technology: "LoRaWAN",
      subCategory: "Soil Sensors",
      learnMore: "/product/lorawan/sensors/soil-sensors/macsync-l-soil-moisture-sensor-datasheet",
    },
    {
      id: 45,
      name: "Industrial UWB Tag",
      description: "UWB MacTag3",
      summary: "Experience long-range, low-power connectivity with secure & reliable data transmission",
      tags: ["New"],
      image: "/docs/img/devices/uwb-tag-mactag-four.webp",
      category: "Sensors",
      technology: "BLE",
      subCategory: "Trackers",
      learnMore: ROUTES.HOME,
    },
    // Wi-Fi products: one card per Wi-Fi datasheet.
    {
      id: 47,
      name: "Wi-Fi Soil Sensor",
      description: "MacSync Wi-Fi 7-in-1",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: ["New"],
      image: "/docs/img/devices/macnman-lorawan-soil-sensor-seven-in-one.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Soil Sensors",
      learnMore: "/product/wifi/sensors/soil-sensors/macsync-wifi-7-in-1-soil-sensor-datasheet",
    },
    {
      id: 48,
      name: "Wi-Fi Temperature & Humidity",
      description: "MacSync-WT1",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-temperature-humidity-sensor.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/wifi/sensors/temperature/macsync-wt-one-datasheet",
    },
    {
      id: 49,
      name: "Wi-Fi Compact Temperature & Humidity",
      description: "MWTH 301",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/lorawan/sensors/macsync/mini-lorawan-temperature-humidity-sensor.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/wifi/sensors/temperature/wlth-temp-humi-sensor-datasheet",
    },
    {
      id: 50,
      name: "Wi-Fi RTD Sensor (PT100)",
      description: "MacSync-WRTDX2",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/lorawan-rtd-sensor-for-accurate-temperature-monitoring.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/wifi/sensors/temperature/macsync-wifi-rtd-sensor-x-series",
    },
    {
      id: 51,
      name: "Wi-Fi RTD Sensor (PT1000)",
      description: "MacSync-WRTDX5",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/lorawan-rtd-sensor-for-accurate-temperature-monitoring.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Temperature & Humidity",
      learnMore: "/product/wifi/sensors/temperature/macsync-w-rtd-x-five-datasheet",
    },
    {
      id: 52,
      name: "Wi-Fi Ultrasonic Sensor",
      description: "MacRay-WU4",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/lorawan-ultrasonic-sensor-logo-flat.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Ultrasonic Sensors",
      learnMore: "/product/wifi/sensors/level-sensors/macray-lorawan-ultrasonic-sensor-sub-four-meter-gen-one",
    },
    {
      id: 53,
      name: "Wi-Fi ToF Sensor",
      description: "MacRay-ToF-WXx",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/lorawan-time-of-flight-sensor-macnman.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Time of Flight",
      learnMore: "/product/wifi/sensors/level-sensors/macray-tof-x-series",
    },
    {
      id: 54,
      name: "Wi-Fi CO2 Sensor",
      description: "MacSync-WCO2X",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/devices/macnman-lorawan-carbon-sensor-one.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "CO2 Sensors",
      learnMore: "/product/wifi/sensors/environmental-sensors/macsync-w-co-2-sensors",
    },
    {
      id: 55,
      name: "Wi-Fi Odor Sensor",
      description: "MacSync-W-Odor-X1",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/lorawan/sensors/macsync/macsync-lts-x1-industrial-environmental-sensor-side-view.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Air Quality Sensors",
      learnMore: "/product/wifi/sensors/environmental-sensors/macsync-odor-x-one-datasheet",
    },
    {
      id: 56,
      name: "Wi-Fi H2S & NH3 Gas Sensor",
      description: "MacSync-WGSX2",
      summary: "Sends data over your existing Wi-Fi to MQTT or HTTPS, with no gateway needed",
      tags: [],
      image: "/docs/img/lorawan/sensors/macsync/macsync-co-tow-sensor-image-front.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Gas Sensors",
      learnMore: "/product/wifi/sensors/environmental-sensors/macsync-w-nh-three-h-two-s-2-sensors",
    },
    {
      id: 57,
      name: "RS485 to Wi-Fi Datalogger",
      description: "MacSync-WX1-PO",
      summary: "Connects RS485 Modbus and analog sensors to your cloud over Wi-Fi",
      tags: [],
      image: "/docs/img/devices/macsync-std-img.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Dataloggers",
      learnMore: "/product/wifi/dataloggers/macsync-w-power-operated-x-two",
    },
    {
      id: 58,
      name: "Battery RS485 to Wi-Fi Datalogger",
      description: "MacSync-WX1-BO",
      summary: "Battery-operated RS485 and analog data logging over Wi-Fi, with no mains power",
      tags: [],
      image: "/docs/img/devices/macsync-std-img.webp",
      category: "Sensors",
      technology: "Wi-Fi",
      subCategory: "Dataloggers",
      learnMore: "/product/wifi/dataloggers/macsync-l-std-battery-operated-gen-one",
    },
    {
      id: 59,
      name: "Wi-Fi Relay Controller",
      description: "MacSet-WX1",
      summary: "Remote relay switching and automation over your existing Wi-Fi network",
      tags: [],
      image: "/docs/img/devices/macset-logo-gen-two.webp",
      category: "Controllers",
      technology: "Wi-Fi",
      subCategory: "Relay Controllers",
      learnMore: "/product/wifi/controllers/macset-wx-one-datasheet",
    },
    {
      id: 60,
      name: "BLE to Wi-Fi Gateway",
      description: "Setu WX1",
      summary: "Bridges BLE sensors and tags to your servers over Wi-Fi, Ethernet or LTE",
      tags: [],
      image: "/docs/img/devices/lorawan-indoor-gateway-setu-logo.webp",
      category: "Gateways",
      technology: "Wi-Fi",
      subCategory: "BLE Gateways",
      learnMore: "/product/ble/gateway/setu-wx-one-datasheet",
    },
  ],
};

const categories = ["LoRaWAN", "Cellular", "WiFi", "Ble", "Modules", "Other", "All"];
const techOptions = ["Sensors", "Controllers", "Gateways", "Converters", "Modules", "All"];

const getCategoryIcon = (category: string, isActive: boolean) => {
  const size = 20;
  const className = isActive ? "text-[#DA2744]" : "text-[#9E9E9E]";
  switch (category) {
    case "LoRaWAN":
      return <Radio size={size} className={className} />;
    case "Cellular":
      return <ArrowDownUp size={size} className={className} />;
    case "WiFi":
      return <FiWifi size={size} className={className} />;
    case "Ble":
      return <FiBluetooth size={size} className={className} />;
    case "Modules":
      return <CircuitBoard size={size} className={className} />;
    case "Other":
      return <FiPackage size={size} className={className} />;
    default:
      return <FiGrid size={size} className={className} />;
  }
};

function ProductPageContent() {
  const [activeCategory, setActiveCategory] = useState<string>("LoRaWAN");
  const [activeTech, setActiveTech] = useState<string>("All");
  const [activeSub, setActiveSub] = useState<string>("All");
  const [techSliderStyle, setTechSliderStyle] = useState({ left: 0, width: 0 });
  const [techTransitionEnabled, setTechTransitionEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const techFilterRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute tech slider position whenever activeTech, techOptions, mounted changes, or on resize
  useEffect(() => {
    const updateSlider = () => {
      const idx = techOptions.indexOf(activeTech);
      if (idx === -1) return;
      const btn = techFilterRefs.current[idx];
      if (!btn) return;
      const parent = btn.parentElement;
      if (!parent) return;
      const parentRect = parent.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      setTechSliderStyle({
        left: btnRect.left - parentRect.left,
        width: btnRect.width,
      });
      setTechTransitionEnabled(true);
    };

    updateSlider();

    window.addEventListener("resize", updateSlider);
    return () => window.removeEventListener("resize", updateSlider);
  }, [activeTech, mounted]);

  const scrollSub = (direction: "left" | "right") => {
    if (subScrollRef.current) {
      subScrollRef.current.scrollBy({
        left: direction === "left" ? -240 : 240,
        behavior: "smooth",
      });
    }
  };

  // Dynamic subcategories filter options based on active category, active tech
  const getSubOptions = () => {
    const matchedProducts = data.products.filter((p) => {
      const catMatch =
        activeCategory === "All" ||
        (activeCategory === "LoRaWAN" && p.technology === "LoRaWAN") ||
        (activeCategory === "Cellular" && p.technology === "Cellular") ||
        (activeCategory === "WiFi" && p.technology === "Wi-Fi") ||
        (activeCategory === "Ble" && p.technology === "BLE") ||
        (activeCategory === "Modules" && p.category === "Modules") ||
        (activeCategory === "Other" &&
          (p.technology !== "LoRaWAN" &&
            p.technology !== "Cellular" &&
            p.technology !== "Wi-Fi" &&
            p.technology !== "BLE" &&
            p.category !== "Modules"));

      const techMatch =
        activeTech === "All" ||
        (activeTech === "Sensors" && p.category === "Sensors") ||
        (activeTech === "Controllers" && p.category === "Controllers") ||
        (activeTech === "Gateways" && p.category === "Gateways") ||
        (activeTech === "Converters" && p.subCategory === "Converters") ||
        (activeTech === "Modules" && p.category === "Modules");

      return catMatch && techMatch;
    });

    const subs = new Set<string>();
    matchedProducts.forEach((p) => {
      if (p.subCategory) {
        subs.add(p.subCategory);
      }
    });

    return ["All", ...Array.from(subs)];
  };

  const subOptions = getSubOptions();

  // Reset dependent subcategory filter when category or tech changes
  useEffect(() => {
    const availableSubs = getSubOptions();
    if (!availableSubs.includes(activeSub)) {
      setActiveSub("All");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, activeTech]);

  const filteredProducts = data.products.filter((p) => {
    const catMatch =
      activeCategory === "All" ||
      (activeCategory === "LoRaWAN" && p.technology === "LoRaWAN") ||
      (activeCategory === "Cellular" && p.technology === "Cellular") ||
      (activeCategory === "WiFi" && p.technology === "Wi-Fi") ||
      (activeCategory === "Ble" && p.technology === "BLE") ||
      (activeCategory === "Modules" && p.category === "Modules") ||
      (activeCategory === "Other" &&
        (p.technology !== "Cellular" &&
          p.technology !== "LoRaWAN" &&
          p.technology !== "Wi-Fi" &&
          p.technology !== "BLE" &&
          p.category !== "Modules"));

    const techMatch =
      activeTech === "All" ||
      (activeTech === "Sensors" && p.category === "Sensors") ||
      (activeTech === "Controllers" && p.category === "Controllers") ||
      (activeTech === "Gateways" && p.category === "Gateways") ||
      (activeTech === "Converters" && p.subCategory === "Converters") ||
      (activeTech === "Modules" && p.category === "Modules");

    const subMatch = activeSub === "All" || p.subCategory === activeSub;
    return catMatch && techMatch && subMatch;
  });

  return (
    <section className="product-page-container home-page bg-white min-h-screen">
      {/* Hero Header Area */}
      <div className="home-hero pt-[110px] md:pt-[50px] flex flex-col items-center">
        {/* Main Title */}
        <h1
          className="home-title text-center font-semibold text-[#1E1E1E] px-4"
          style={{
            fontFamily: "var(--font-roboto), Roboto, sans-serif",
            fontSize: "36px",
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
        >
          Find the Right Macnman Product for Your IoT Application
        </h1>

        {/* 3. Bottom Support & Ecosystem Pills */}
        <div className="home-ctas flex flex-col md:flex-row justify-center items-center gap-16 mt-4  max-w-6xl mx-auto px-4">
          {/* Pill 1: Call Expert */}
          <a
            href="tel:+917972856163"
            aria-label="Call our IoT expert at +91 79728 56163 for assistance selecting products"
            className="group support-pill relative overflow-hidden bg-white flex items-center gap-4 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] px-5 py-4 rounded-full hover:border-[#DA2744] hover:scale-[1.02] hover:shadow-[0_10px_25px_rgba(218,39,68,0.25)] w-full md:w-auto"
          >
            {/* Curved fill background overlay */}
            <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-8 h-8 bg-[#DA2744] rounded-full transition-transform duration-1000 ease-in-out scale-0 group-hover:scale-[18] z-0 pointer-events-none" />
            <div className="relative z-10 w-10 h-10 rounded-full overflow-hidden border border-gray-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/docs/img/HeroSection/circle-girl.webp"
                alt="IoT Expert"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="relative z-10 text-left leading-tight">
              <p className="text-xs text-gray-500 font-medium group-hover:text-white/80 transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Need Help Selecting Product?
              </p>
              <p className="text-sm text-[#DA2744] font-bold group-hover:text-white transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Call IoT Expert
              </p>
            </div>
          </a>

          {/* Pill 2: Explore Ecosystem */}
          <Link
            href="/"
            aria-label="Explore the complete lineup of Macnman IoT products"
            className="group support-pill relative overflow-hidden bg-white flex items-center gap-4 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] px-6 py-4 rounded-full hover:border-[#DA2744] hover:scale-[1.02] hover:shadow-[0_10px_25px_rgba(218,39,68,0.25)] w-full md:w-auto"
          >
            {/* Curved fill background overlay */}
            <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-8 h-8 bg-[#DA2744] rounded-full transition-transform duration-1000 ease-in-out scale-0 group-hover:scale-[18] z-0 pointer-events-none" />
            <div className="relative -ml-1 z-10 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 group-hover:bg-white/20 group-hover:text-white group-hover:scale-105 transition-all duration-300 flex-shrink-0">
              <FiShoppingBag className="w-5 h-5" />
            </div>
            <div className="relative z-10 text-left leading-tight">
              <p className="text-xs text-gray-500 font-medium group-hover:text-white/80 transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Discover Complete Lineup
              </p>
              <p className="text-sm text-[#DA2744] font-bold group-hover:text-white transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Explore Ecosystem
              </p>
            </div>
          </Link>

          {/* Pill 3: Connect Support */}
          <a
            href="tel:+917972856163"
            aria-label="Contact Macnman support at +91 79728 56163"
            className="group support-pill relative overflow-hidden bg-white flex items-center gap-4 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] px-6 py-4 rounded-full hover:border-[#DA2744] hover:scale-[1.02] hover:shadow-[0_10px_25px_rgba(218,39,68,0.25)] w-full md:w-auto"
          >
            {/* Curved fill background overlay */}
            <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-8 h-8 bg-[#DA2744] rounded-full transition-transform duration-1000 ease-in-out scale-0 group-hover:scale-[18] z-0 pointer-events-none" />
            <div className="relative -ml-1 z-10 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 group-hover:bg-white/20 group-hover:text-white group-hover:scale-105 transition-all duration-300 flex-shrink-0">
              <FiHeadphones className="w-5 h-5" />
            </div>
            <div className="relative z-10 text-left leading-tight">
              <p className="text-xs text-gray-500 font-medium group-hover:text-white/80 transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Looking for Support ?
              </p>
              <p className="text-sm text-[#DA2744] font-bold group-hover:text-white transition-colors duration-1000 ease-in-out m-0" style={{ margin: 0 }}>
                Connect with Macnman
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* Categories Tabs Filter */}
      <div className="home-tech-tabs relative max-w-[930px] mx-auto w-full px-4 mb-8 mt-10">
        <div className="flex justify-between items-center max-w-[930px] mx-auto pb-4">
          <div className="home-tech-tabs__list flex gap-[44px] items-center justify-center relative flex-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                  }}
                  type="button"
                  className="flex flex-col items-center gap-2 transition-all duration-200"
                >
                  <div
                    className={`w-[48px] h-[48px] rounded-full flex items-center justify-center transition-all duration-200 ${isActive
                      ? "border border-[#DA2744] bg-white shadow-[0_2px_8px_rgba(218,39,68,0.1)]"
                      : "border border-transparent bg-transparent"
                      }`}
                  >
                    {getCategoryIcon(cat, isActive)}
                  </div>
                  <span
                    className="text-xs md:text-sm transition-all duration-200"
                    style={{
                      fontFamily: "var(--font-roboto), Roboto, sans-serif",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "#DA2744" : "#9E9E9E",
                    }}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technology sliding capsule filter */}
      {techOptions.length > 1 && (
        <div className="relative max-w-4xl mx-auto px-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter products by technology"
            className="home-capsule relative flex items-center mx-auto p-[4px]"
            style={{
              width: "min(640px, 100%)",
              height: "48px",
              background: "#F9F9F9",
              borderRadius: "50px",
            }}
          >
            {/* White pill slider */}
            <div
              className={`home-capsule__slider absolute top-[4px] bottom-[4px] bg-[#1E1E1E] rounded-full ${techTransitionEnabled ? "transition-all duration-[220ms] ease-[cubic-bezier(0.34,1.0,0.64,1)]" : ""
                }`}
              style={{
                left: `${techSliderStyle.left}px`,
                width: `${techSliderStyle.width}px`,
                boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
              }}
            />

            {techOptions.map((tech, idx) => {
              const isActive = activeTech === tech;
              return (
                <button
                  ref={(el) => {
                    techFilterRefs.current[idx] = el;
                  }}
                  key={tech}
                  onClick={() => setActiveTech(tech)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="products-slider"
                  type="button"
                  className={`home-capsule__tab relative z-10 flex-1 h-full text-[14px] tracking-[-0.01em] transition-all duration-150 ${isActive
                    ? "font-semibold text-[#FFFFFF]"
                    : "font-medium text-[#86868B] hover:text-[#1D1D1F]"
                    }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Subcategory Pills Filter */}
      {subOptions.length > 1 && (
        <div className="home-subcats flex items-center justify-between gap-4 mb-10 max-w-[1054px] mx-auto px-4">
          {/* Left Arrow Button */}
          <button
            onClick={() => scrollSub("left")}
            type="button"
            className="home-subcats__arrow p-2 mr-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center flex-shrink-0"
            aria-label="Previous subcategory"
          >
            <FiChevronLeft className="w-4 h-4 text-gray-600" />
          </button>

          {/* Subcategories list */}
          <div
            ref={subScrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide py-1.5 scroll-smooth items-center flex-1 justify-start"
          >
            {subOptions.map((sub) => {
              const isActive = activeSub === sub;
              return (
                <button
                  key={sub}
                  onClick={() => {
                    setActiveSub(sub);
                  }}
                  type="button"
                  className={`text-[15px] font-bold pt-2 pb-1 whitespace-nowrap flex-shrink-0 transition-all border-b-2 ${isActive
                    ? "text-[#DA2744] border-[#DA2744]"
                    : "text-gray-400 hover:text-gray-900 border-transparent"
                    }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scrollSub("right")}
            type="button"
            className="home-subcats__arrow p-2 ml-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center flex-shrink-0"
            aria-label="Next subcategory"
          >
            <FiChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )}

      {/* Product Cards Responsive Grid */}
      <div className="home-products max-w-6xl mx-auto px-6 pb-24">
        {filteredProducts.length > 0 ? (
          <div className="home-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-10 justify-items-center">
            {filteredProducts.map((p) => {
              const displayCategory = p.category ? p.category.slice(0, -1).toUpperCase() : "SENSOR";
              return (
                <div key={p.id} className="home-card-wrap relative">
                  <Link
                    href={p.learnMore || "#"}
                    className="home-card group bg-white border border-gray-200/80 pt-3 px-4 pb-4 flex flex-col cursor-pointer block relative"
                    style={{
                      width: "231.62939453125px",
                      minHeight: "299.95013427734375px",
                      borderRadius: "16px",
                      borderWidth: "0.3px",
                    }}
                    aria-label={`Explore product ${p.name}`}
                  >
                    {/* Product Image Container */}
                    <div
                      className="home-card__media relative rounded-2xl p-2 flex items-center justify-center mb-2.5 mx-auto pointer-events-none"
                      style={{
                        width: "145px",
                        height: "165px",
                      }}
                    >
                      <div className="relative w-full h-full">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col flex-1 pointer-events-none">
                      <span className="text-[#DA2845] text-[10px] font-bold tracking-wider uppercase">
                        {displayCategory}
                      </span>
                      <h4
                        className="home-card__title text-base font-bold mt-1 line-clamp-1"
                        style={{
                          color: "#303031",
                          fontFamily: "var(--font-roboto), Roboto, sans-serif",
                        }}
                      >
                        {p.name}
                      </h4>
                      <p
                        className="home-card__summary mt-1.5"
                        style={{
                          width: "191.7px",
                          height: "42px",
                          fontFamily: "var(--font-roboto), Roboto, sans-serif",
                          fontSize: "12px",
                          fontWeight: 400,
                          lineHeight: "100%",
                          color: "#303031",
                        }}
                      >
                        {p.summary}
                      </p>

                      {/* Explore Capsule Button */}
                      <div className="flex justify-end mt-auto pt-4">
                        <span className="inline-flex items-center text-[10px] font-bold text-gray-700 bg-gray-100 group-hover:bg-gray-200 transition px-3.5 py-1 rounded-full">
                          Explore <span className="ml-1 text-[8px]">&gt;</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg font-medium">
              No products match the selected criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <ProductPageContent />
    </main>
  );
}