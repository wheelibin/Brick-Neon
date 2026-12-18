module.exports = [
  { "type": "heading", "defaultValue": "Brick Neon Config" },
  {
    "type": "section",
    "items": [
      {
        "type": "select", "messageKey": "KEY_HOURS_MINUTES_SEPARATOR", "label": "Hours and Minutes Separator",
        "defaultValue": "0", "serializeValueAs": "integer",
        "options": [ { "label": "Colon :", "value": "0" }, { "label": "Dot .", "value": "1" } ]
      },
      {
        "type": "select", "messageKey": "KEY_DATE_FORMAT", "label": "Date format",
        "defaultValue": "0", "serializeValueAs": "integer",
        "options": [
          { "label": "Month Day Year", "value": "0" },
          { "label": "Day Month Year", "value": "1" },
          { "label": "YYYY-MM-DD", "value": "2" }
        ]
      },
      {
        "type": "select", "messageKey": "KEY_LANGUAGE", "label": "Language",
        "defaultValue": "255", "serializeValueAs": "integer",
        "options": [
          { "label": "Default", "value": "255" },
          { "label": "Català", "value": "5" },
          { "label": "Italiano", "value": "1" },
          { "label": "Melayu", "value": "6" },
          { "label": "Nederlandse", "value": "3" },
          { "label": "Norsk", "value": "4" },
          { "label": "Svenska", "value": "0" }
        ]
      },
      {
        "type": "select", "messageKey": "KEY_BLUETOOTH_ALERT", "label": "Bluetooth alert",
        "defaultValue": "2", "serializeValueAs": "integer",
        "options": [
          { "label": "Disabled", "value": "0" },
          { "label": "Silent", "value": "1" },
          { "label": "Weak buzz", "value": "2" },
          { "label": "Normal buzz", "value": "3" },
          { "label": "Strong buzz", "value": "4" },
          { "label": "Double buzz", "value": "5" }
        ]
      },
      {
        "type": "select", "messageKey": "KEY_INFO_DISPLAY", "label": "Info display",
        "description": "Steps needs Pebble Health enabled (not available on Pebble Classic/Steel).",
        "defaultValue": "0", "serializeValueAs": "integer",
        "options": [ { "label": "Battery", "value": "0" }, { "label": "Steps", "value": "1" } ]
      }
    ]
  },
  { "type": "submit", "defaultValue": "Save" }
];
