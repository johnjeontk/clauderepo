# AWS Setup Guide Mobile App

A comprehensive mobile app that provides step-by-step instructions for setting up Amazon Web Services (AWS) for deploying websites and mobile applications.

## Features

- **6 Comprehensive Guides**:
  1. Getting Started with AWS
  2. Deploying a Website (S3, CloudFront, Route 53)
  3. Deploying a Backend API (Lambda, EC2, Elastic Beanstalk)
  4. Mobile App Backend Setup (AWS Amplify, AppSync)
  5. Security & Best Practices
  6. Monitoring & Optimization

- **Interactive Features**:
  - Progress tracking for each guide
  - Mark steps as completed
  - Search functionality
  - Estimated time and difficulty for each step
  - Clean, intuitive UI with AWS branding

- **40+ Detailed Steps** covering everything from account creation to advanced deployment strategies

## Screenshots

The app includes:
- Home screen with all guide categories
- Category screen with step-by-step breakdown
- Detailed instruction view for each step
- Progress tracking and completion checkboxes

## Prerequisites

Before running this app, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed if not present)

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd aws-setup-guide-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

   This will open the Expo Developer Tools in your browser.

## Running the App

### On Your Physical Device

1. Install the **Expo Go** app:
   - iOS: Download from App Store
   - Android: Download from Google Play

2. Scan the QR code shown in the terminal or browser using:
   - iOS: Camera app
   - Android: Expo Go app

### On iOS Simulator (Mac only)

```bash
npm run ios
```

### On Android Emulator

```bash
npm run android
```

Note: Make sure you have Android Studio installed with an emulator set up.

### On Web Browser

```bash
npm run web
```

## Project Structure

```
aws-setup-guide-app/
├── App.js                      # Main app navigation
├── package.json                # Dependencies and scripts
├── app.json                    # Expo configuration
├── babel.config.js             # Babel configuration
├── data/
│   └── awsGuideData.js        # All guide content and steps
├── screens/
│   ├── HomeScreen.js          # Main guide categories screen
│   ├── CategoryScreen.js      # Steps list for a category
│   └── StepDetailsScreen.js   # Detailed instructions for a step
└── README.md                   # This file
```

## Guide Content

The app covers these major topics:

### 1. Getting Started with AWS
- Creating an AWS account
- Setting up MFA
- Creating IAM users

### 2. Deploying a Website
- S3 static website hosting
- CloudFront CDN setup
- Custom domain with Route 53

### 3. Deploying a Backend API
- Elastic Beanstalk deployment
- Lambda + API Gateway (serverless)
- RDS database setup
- Environment variables and secrets

### 4. Mobile App Backend Setup
- AWS Amplify CLI
- Authentication with Cognito
- GraphQL and REST APIs
- File storage with S3
- Push notifications

### 5. Security & Best Practices
- CloudTrail logging
- Billing alerts
- IAM least privilege
- API Gateway security
- Database security

### 6. Monitoring & Optimization
- CloudWatch dashboards
- CloudWatch alarms
- Application logging
- Cost optimization strategies

## Customization

### Adding New Guides

Edit `data/awsGuideData.js` and add new guide objects:

```javascript
{
  id: '7',
  title: 'Your New Guide',
  icon: '🎯',
  steps: [
    {
      id: '7-1',
      title: 'Step Title',
      description: 'Brief description',
      details: 'Detailed instructions...',
      estimatedTime: '10 minutes',
      difficulty: 'Easy'
    }
  ]
}
```

### Styling

Modify the styles in each screen component to match your branding. The app currently uses AWS's signature orange color (#FF9900).

## Technologies Used

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform for React Native
- **React Navigation**: Navigation library
- **AsyncStorage**: Local data persistence for progress tracking

## Building for Production

### iOS (requires Mac)

```bash
expo build:ios
```

### Android

```bash
expo build:android
```

For detailed build instructions, see [Expo's Building Standalone Apps guide](https://docs.expo.dev/classic/building-standalone-apps/).

## Contributing

Feel free to submit issues or pull requests to improve the guide content or app functionality.

## License

This project is open source and available for educational purposes.

## Acknowledgments

- AWS documentation and best practices
- AWS branding and color scheme
- React Native and Expo communities

## Support

If you encounter any issues or have questions:
1. Check the Expo documentation: https://docs.expo.dev/
2. Review AWS documentation: https://docs.aws.amazon.com/
3. Open an issue in this repository

---

**Note**: This app provides instructions only. You'll need an actual AWS account to implement the steps described in the guides.
