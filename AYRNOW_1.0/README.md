# AYRNOW 1.0

A modern Flutter application built with Dart.

## Getting Started

### Prerequisites
- Flutter SDK (v3.0.0 or higher)
- Dart SDK (v3.0.0 or higher)
- Android Studio or Xcode (for mobile development)

### Installation

1. **Install Flutter dependencies:**
   ```bash
   flutter pub get
   ```

2. **Run the app:**
   ```bash
   flutter run
   ```

### Project Structure

```
AYRNOW_1.0/
├── lib/
│   ├── main.dart              # Application entry point
│   ├── screens/               # App screens and pages
│   ├── models/                # Data models
│   ├── services/              # Business logic and services
│   ├── widgets/               # Custom reusable widgets
│   └── utils/                 # Utility functions and constants
├── test/                       # Unit and widget tests
├── assets/                     # Images and other assets
├── pubspec.yaml               # Package dependencies
└── README.md                  # This file
```

## Features

- Modern Material 3 design
- State management with Provider
- Clean code architecture
- Responsive UI
- HTTP networking support

## Development

### Running Tests

```bash
flutter test
```

### Code Analysis

```bash
flutter analyze
```

### Building for Release

**Android:**
```bash
flutter build apk --release
```

**iOS:**
```bash
flutter build ios --release
```

## Dependencies

- **provider**: State management
- **http**: HTTP client for API requests
- **intl**: Internationalization support
- **cupertino_icons**: iOS-style icons

## Contributing

To contribute to this project:

1. Create a feature branch
2. Make your changes
3. Run tests and analysis
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or issues, please create an issue in the repository.
