export const awsGuideData = [
  {
    id: '1',
    title: 'Getting Started with AWS',
    icon: '🚀',
    steps: [
      {
        id: '1-1',
        title: 'Create an AWS Account',
        description: 'First step to start using AWS services',
        details: `1. Go to https://aws.amazon.com
2. Click "Create an AWS Account"
3. Enter your email address and choose an account name
4. Provide contact information (personal or business)
5. Enter payment information (free tier available)
6. Verify your identity via phone
7. Choose a support plan (Basic/Free is fine to start)
8. Wait for account activation (usually a few minutes)

💡 Tip: Use a strong password and enable MFA (Multi-Factor Authentication) for security.`,
        estimatedTime: '10-15 minutes',
        difficulty: 'Easy'
      },
      {
        id: '1-2',
        title: 'Set Up Multi-Factor Authentication (MFA)',
        description: 'Secure your AWS account',
        details: `1. Sign in to AWS Management Console
2. Click your account name (top right) → Security Credentials
3. Scroll to "Multi-factor authentication (MFA)"
4. Click "Assign MFA device"
5. Choose "Virtual MFA device"
6. Use an authenticator app (Google Authenticator, Authy, etc.)
7. Scan the QR code with your app
8. Enter two consecutive MFA codes
9. Click "Assign MFA"

⚠️ Important: Save your MFA device info securely. Losing access means account recovery process.`,
        estimatedTime: '5 minutes',
        difficulty: 'Easy'
      },
      {
        id: '1-3',
        title: 'Create an IAM User',
        description: 'Create a user for daily operations instead of using root account',
        details: `1. Go to IAM (Identity and Access Management) service
2. Click "Users" → "Add users"
3. Enter username (e.g., "admin-user")
4. Select both:
   - Access key (for programmatic access)
   - Password (for console access)
5. Click "Next: Permissions"
6. Choose "Attach existing policies directly"
7. Select "AdministratorAccess" for full admin rights
8. Click "Next: Tags" (optional)
9. Click "Next: Review" → "Create user"
10. SAVE your Access Key ID and Secret Access Key securely!

💡 Best Practice: Never use root account for daily tasks. Always use IAM users.`,
        estimatedTime: '5 minutes',
        difficulty: 'Easy'
      }
    ]
  },
  {
    id: '2',
    title: 'Deploying a Website',
    icon: '🌐',
    steps: [
      {
        id: '2-1',
        title: 'Set Up S3 Bucket for Static Website',
        description: 'Host your static website on Amazon S3',
        details: `1. Go to S3 service in AWS Console
2. Click "Create bucket"
3. Enter a unique bucket name (e.g., "my-website-bucket")
4. Choose your region (pick closest to your users)
5. Uncheck "Block all public access"
6. Acknowledge the warning
7. Click "Create bucket"
8. Click on your bucket name
9. Go to "Properties" tab
10. Scroll to "Static website hosting"
11. Click "Edit"
12. Enable "Static website hosting"
13. Enter "index.html" as index document
14. Enter "error.html" as error document (optional)
15. Click "Save changes"

📌 Note: Your website endpoint URL will be shown in the properties.`,
        estimatedTime: '10 minutes',
        difficulty: 'Easy'
      },
      {
        id: '2-2',
        title: 'Configure S3 Bucket Policy',
        description: 'Make your website publicly accessible',
        details: `1. In your S3 bucket, go to "Permissions" tab
2. Scroll to "Bucket policy"
3. Click "Edit"
4. Paste this policy (replace YOUR-BUCKET-NAME):

{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}

5. Click "Save changes"

⚠️ Security: This makes your bucket publicly readable. Only use for public websites.`,
        estimatedTime: '5 minutes',
        difficulty: 'Medium'
      },
      {
        id: '2-3',
        title: 'Upload Website Files',
        description: 'Upload your HTML, CSS, and JavaScript files',
        details: `1. In your S3 bucket, click "Upload"
2. Click "Add files" or "Add folder"
3. Select your website files (index.html, CSS, JS, images, etc.)
4. Click "Upload"
5. Wait for upload to complete
6. Go to "Properties" → "Static website hosting"
7. Click the website endpoint URL
8. Your website should now be live!

💡 Tip: For automatic deployments, consider using AWS CLI or CI/CD tools.`,
        estimatedTime: '5-10 minutes',
        difficulty: 'Easy'
      },
      {
        id: '2-4',
        title: 'Set Up CloudFront (CDN)',
        description: 'Add a CDN for faster global access and HTTPS',
        details: `1. Go to CloudFront service
2. Click "Create distribution"
3. Origin domain: Select your S3 bucket
4. Origin access: Choose "Legacy access identities"
5. Click "Create new OAI" and "Yes, update bucket policy"
6. Viewer protocol policy: "Redirect HTTP to HTTPS"
7. Allowed HTTP methods: GET, HEAD
8. Cache policy: "CachingOptimized"
9. Price class: Choose based on your needs
10. Alternate domain names (CNAME): Add your custom domain if you have one
11. SSL certificate: Use default or request/import custom
12. Default root object: "index.html"
13. Click "Create distribution"
14. Wait 5-15 minutes for deployment

📌 Your CloudFront URL will be like: d1234abcd.cloudfront.net`,
        estimatedTime: '20 minutes + deployment time',
        difficulty: 'Medium'
      },
      {
        id: '2-5',
        title: 'Set Up Custom Domain with Route 53',
        description: 'Use your own domain name',
        details: `1. Go to Route 53 service
2. Click "Hosted zones" → "Create hosted zone"
3. Enter your domain name (e.g., example.com)
4. Type: Public hosted zone
5. Click "Create hosted zone"
6. Note the NS (nameserver) records
7. Update your domain registrar's nameservers with these NS records
8. Wait for DNS propagation (up to 48 hours, usually faster)
9. Create an A record:
   - Click "Create record"
   - Record name: leave blank for root domain or "www"
   - Record type: A
   - Alias: Yes
   - Route traffic to: CloudFront distribution
   - Select your distribution
   - Click "Create records"

🎯 Result: Your website will be accessible via your custom domain!`,
        estimatedTime: '15 minutes + DNS propagation',
        difficulty: 'Medium'
      }
    ]
  },
  {
    id: '3',
    title: 'Deploying a Backend API',
    icon: '⚙️',
    steps: [
      {
        id: '3-1',
        title: 'Choose Your Deployment Method',
        description: 'Understand different options for hosting your backend',
        details: `AWS offers several options for backend deployment:

1. **EC2 (Elastic Compute Cloud)**
   - Traditional virtual servers
   - Full control over environment
   - Best for: Custom configurations, existing apps
   - Complexity: Medium-High

2. **Elastic Beanstalk**
   - Platform-as-a-Service (PaaS)
   - Handles infrastructure automatically
   - Best for: Quick deployments, standard apps
   - Complexity: Low-Medium

3. **Lambda (Serverless)**
   - Run code without managing servers
   - Pay only for execution time
   - Best for: APIs, microservices, event-driven apps
   - Complexity: Medium

4. **ECS/EKS (Containers)**
   - Docker container orchestration
   - Best for: Containerized apps, microservices
   - Complexity: High

💡 Recommendation: Start with Elastic Beanstalk for simplicity or Lambda for serverless.`,
        estimatedTime: 'Reading time',
        difficulty: 'Easy'
      },
      {
        id: '3-2',
        title: 'Deploy with Elastic Beanstalk',
        description: 'Easy deployment for web applications',
        details: `1. Go to Elastic Beanstalk service
2. Click "Create application"
3. Enter application name
4. Platform: Choose your language (Node.js, Python, Java, etc.)
5. Application code: Upload your code (ZIP file)
6. Click "Create application"
7. Wait 5-10 minutes for environment creation
8. Your app will get a URL like: myapp.elasticbeanstalk.com

Environment Setup:
- EB handles: Load balancing, auto-scaling, health monitoring
- You can configure: Instance type, environment variables, database

Deployment Commands (using EB CLI):
\`\`\`bash
# Install EB CLI
pip install awsebcli

# Initialize your project
eb init

# Create environment and deploy
eb create my-environment

# Deploy updates
eb deploy

# Open your app
eb open
\`\`\`

💡 Tip: Use .ebextensions folder for advanced configuration.`,
        estimatedTime: '15-20 minutes',
        difficulty: 'Medium'
      },
      {
        id: '3-3',
        title: 'Deploy Serverless API with Lambda + API Gateway',
        description: 'Create a serverless REST API',
        details: `Method 1: Using AWS Console

1. Create Lambda Function:
   - Go to Lambda service
   - Click "Create function"
   - Choose "Author from scratch"
   - Function name: "myAPIFunction"
   - Runtime: Node.js, Python, etc.
   - Click "Create function"
   - Write your function code
   - Click "Deploy"

2. Create API Gateway:
   - Go to API Gateway service
   - Click "Create API" → REST API
   - Choose "New API"
   - API name: "myAPI"
   - Click "Create API"
   - Actions → Create Resource (e.g., /users)
   - Actions → Create Method (e.g., GET)
   - Integration type: Lambda Function
   - Select your Lambda function
   - Click "Save" and confirm permissions
   - Actions → Deploy API
   - Stage: "prod"
   - Your API URL: https://abc123.execute-api.region.amazonaws.com/prod

Method 2: Using Serverless Framework
\`\`\`bash
# Install Serverless
npm install -g serverless

# Create project
serverless create --template aws-nodejs --path my-api
cd my-api

# Configure serverless.yml and write functions
# Deploy
serverless deploy

# View endpoints
serverless info
\`\`\`

🚀 Benefit: No servers to manage, auto-scaling, pay per request!`,
        estimatedTime: '20-30 minutes',
        difficulty: 'Medium'
      },
      {
        id: '3-4',
        title: 'Set Up Database with RDS',
        description: 'Managed relational database service',
        details: `1. Go to RDS service
2. Click "Create database"
3. Choose creation method: "Standard create"
4. Engine options:
   - MySQL, PostgreSQL, MariaDB, etc.
   - Choose version
5. Templates: "Free tier" (for testing) or "Production"
6. DB instance identifier: "myapp-db"
7. Master username: "admin"
8. Master password: Create strong password
9. DB instance class: db.t3.micro (free tier eligible)
10. Storage: 20 GB (free tier)
11. VPC: Default or create new
12. Public access: Yes (for development) or No (production)
13. VPC security group: Create new
14. Database name: "myappdb"
15. Click "Create database"
16. Wait 5-10 minutes for creation

Connection Info:
- Endpoint: shown in RDS console
- Port: 3306 (MySQL), 5432 (PostgreSQL)
- Username/Password: what you set

Security Group Setup:
1. Go to EC2 → Security Groups
2. Find your RDS security group
3. Edit inbound rules
4. Add rule: Type=MySQL/PostgreSQL, Source=Your IP or EC2 security group
5. Save

⚠️ Production Tip: Use private subnets and never expose RDS publicly.`,
        estimatedTime: '15 minutes + creation time',
        difficulty: 'Medium'
      },
      {
        id: '3-5',
        title: 'Configure Environment Variables',
        description: 'Securely store configuration and secrets',
        details: `Option 1: Lambda Environment Variables
1. Go to your Lambda function
2. Configuration → Environment variables
3. Click "Edit"
4. Add key-value pairs (e.g., DB_HOST, DB_PASSWORD)
5. Click "Save"

Option 2: Systems Manager Parameter Store
1. Go to Systems Manager → Parameter Store
2. Click "Create parameter"
3. Name: /myapp/database/password
4. Type: "SecureString" (encrypted)
5. Value: your secret
6. Click "Create parameter"

Access in code:
\`\`\`javascript
const AWS = require('aws-sdk');
const ssm = new AWS.SSM();

const params = {
  Name: '/myapp/database/password',
  WithDecryption: true
};

const data = await ssm.getParameter(params).promise();
const password = data.Parameter.Value;
\`\`\`

Option 3: Secrets Manager (more features)
1. Go to Secrets Manager
2. Click "Store a new secret"
3. Secret type: Choose appropriate type
4. Enter secret key/values
5. Secret name: "myapp/db/credentials"
6. Click "Next" and "Store"

💡 Best Practice: Never hardcode secrets in your code!`,
        estimatedTime: '10 minutes',
        difficulty: 'Easy'
      }
    ]
  },
  {
    id: '4',
    title: 'Mobile App Backend Setup',
    icon: '📱',
    steps: [
      {
        id: '4-1',
        title: 'Understanding Mobile Backend Options',
        description: 'Choose the right backend architecture',
        details: `AWS offers specialized services for mobile apps:

1. **AWS Amplify**
   - Complete mobile backend solution
   - Features: Auth, API, Storage, Analytics, Push Notifications
   - Best for: React Native, Flutter, iOS, Android
   - Complexity: Low
   - Recommended: ⭐⭐⭐⭐⭐

2. **API Gateway + Lambda**
   - Custom REST/GraphQL APIs
   - Serverless architecture
   - Best for: Custom requirements
   - Complexity: Medium

3. **AppSync (GraphQL)**
   - Managed GraphQL service
   - Real-time data sync
   - Offline support
   - Best for: Real-time apps, offline-first
   - Complexity: Medium

4. **Mobile Hub (Legacy)**
   - Being replaced by Amplify
   - Not recommended for new projects

💡 Recommendation: Use AWS Amplify for fastest setup and best mobile integration.`,
        estimatedTime: 'Reading time',
        difficulty: 'Easy'
      },
      {
        id: '4-2',
        title: 'Set Up AWS Amplify',
        description: 'Complete backend for mobile apps',
        details: `1. Install Amplify CLI:
\`\`\`bash
npm install -g @aws-amplify/cli

# Configure Amplify
amplify configure
\`\`\`

2. Follow the configuration:
   - Sign in to AWS Console (will open browser)
   - Create IAM user: amplify-cli
   - Attach AdministratorAccess policy
   - Copy Access Key ID and Secret Access Key
   - Paste in terminal

3. Initialize Amplify in your project:
\`\`\`bash
cd your-mobile-app
amplify init
\`\`\`

4. Answer questions:
   - Project name: your-app-name
   - Environment: dev
   - Default editor: your choice
   - App type: javascript/android/ios
   - Framework: react-native/flutter/etc
   - Source directory: src
   - Distribution directory: build
   - Build command: npm run build
   - Start command: npm start
   - AWS Profile: default

5. Amplify creates cloud resources
   - This takes 2-3 minutes

✅ Your Amplify backend is now initialized!`,
        estimatedTime: '10-15 minutes',
        difficulty: 'Easy'
      },
      {
        id: '4-3',
        title: 'Add Authentication to Your Mobile App',
        description: 'User sign-up, sign-in, and account management',
        details: `1. Add auth to your project:
\`\`\`bash
amplify add auth
\`\`\`

2. Configuration options:
   - Default configuration or Manual configuration?
     Choose: Default configuration
   - How do users sign in?
     Choose: Username or Email
   - Advanced settings?
     Choose: No, I am done

3. Push to AWS:
\`\`\`bash
amplify push
\`\`\`

4. Install Amplify libraries in your app:

For React Native:
\`\`\`bash
npm install aws-amplify @aws-amplify/react-native amazon-cognito-identity-js
\`\`\`

5. Configure in your app:
\`\`\`javascript
import { Amplify } from 'aws-amplify';
import awsconfig from './aws-exports';

Amplify.configure(awsconfig);
\`\`\`

6. Use authentication:
\`\`\`javascript
import { Auth } from 'aws-amplify';

// Sign up
await Auth.signUp({
  username: 'user@email.com',
  password: 'Password123!',
  attributes: { email: 'user@email.com' }
});

// Sign in
await Auth.signIn('user@email.com', 'Password123!');

// Sign out
await Auth.signOut();
\`\`\`

🎉 You now have fully managed authentication!`,
        estimatedTime: '15 minutes',
        difficulty: 'Easy'
      },
      {
        id: '4-4',
        title: 'Add API (GraphQL or REST)',
        description: 'Create backend API for your mobile app',
        details: `Option 1: GraphQL API with AppSync

\`\`\`bash
amplify add api
\`\`\`

Configuration:
- Service: GraphQL
- API name: your-api-name
- Authorization: Amazon Cognito User Pool
- Additional auth types: No
- Schema template: Single object with fields

Define your schema:
\`\`\`graphql
type Todo @model @auth(rules: [{allow: owner}]) {
  id: ID!
  title: String!
  description: String
  completed: Boolean
}
\`\`\`

Push to AWS:
\`\`\`bash
amplify push
\`\`\`

Use in your app:
\`\`\`javascript
import { API, graphqlOperation } from 'aws-amplify';
import { createTodo, listTodos } from './graphql/mutations';

// Create
await API.graphql(graphqlOperation(createTodo, {
  input: { title: 'My Todo', completed: false }
}));

// List
const result = await API.graphql(graphqlOperation(listTodos));
\`\`\`

Option 2: REST API with API Gateway + Lambda

\`\`\`bash
amplify add api
\`\`\`

- Service: REST
- API name: your-api-name
- Path: /items
- Lambda function: Create new
- Function name: your-function

Use in your app:
\`\`\`javascript
import { API } from 'aws-amplify';

const response = await API.get('myapi', '/items');
\`\`\`

🔥 Your mobile app now has a scalable backend API!`,
        estimatedTime: '20 minutes',
        difficulty: 'Medium'
      },
      {
        id: '4-5',
        title: 'Add File Storage',
        description: 'Upload and download files (images, videos, etc.)',
        details: `1. Add storage:
\`\`\`bash
amplify add storage
\`\`\`

2. Configuration:
   - Service: Content (Images, audio, video, etc.)
   - Resource name: storage name
   - Bucket name: (auto-generated)
   - Who should have access: Auth users only
   - What access: create/update, read, delete
   - Lambda trigger: No

3. Push to AWS:
\`\`\`bash
amplify push
\`\`\`

4. Install storage module:
\`\`\`bash
npm install @aws-amplify/storage
\`\`\`

5. Use in your app:
\`\`\`javascript
import { Storage } from 'aws-amplify';

// Upload file
await Storage.put('photo.jpg', file, {
  contentType: 'image/jpeg',
  level: 'private' // or 'public' or 'protected'
});

// Download file
const url = await Storage.get('photo.jpg', {
  level: 'private'
});

// List files
const files = await Storage.list('photos/', {
  level: 'private'
});

// Delete file
await Storage.remove('photo.jpg', {
  level: 'private'
});
\`\`\`

Access Levels:
- public: Accessible by all users
- protected: Readable by all, writable by owner
- private: Only accessible by owner

📸 Perfect for profile pictures, media uploads, documents!`,
        estimatedTime: '15 minutes',
        difficulty: 'Easy'
      },
      {
        id: '4-6',
        title: 'Add Push Notifications',
        description: 'Send notifications to mobile devices',
        details: `1. Add analytics (required for notifications):
\`\`\`bash
amplify add analytics
\`\`\`

2. Add notifications:
\`\`\`bash
amplify add notifications
\`\`\`

3. Configuration:
   - Choose: APNS (iOS) and/or FCM (Android)
   - For FCM: Need Firebase Server Key
   - For APNS: Need .p12 certificate

4. Push to AWS:
\`\`\`bash
amplify push
\`\`\`

5. Install push notification libraries:

For React Native:
\`\`\`bash
npm install @aws-amplify/pushnotification
npm install @react-native-community/push-notification-ios
npm install react-native-push-notification
\`\`\`

6. Configure in your app:
\`\`\`javascript
import { Notifications } from 'aws-amplify';

// Request permissions and get token
await Notifications.requestPermissions();

// Listen for notifications
Notifications.onNotification((notification) => {
  console.log('Notification received:', notification);
});
\`\`\`

7. Send notifications from AWS Console:
   - Go to Amazon Pinpoint
   - Campaigns → Create campaign
   - Target segment
   - Write message
   - Schedule and launch

💬 Now you can engage users with push notifications!`,
        estimatedTime: '30 minutes',
        difficulty: 'Medium-Hard'
      }
    ]
  },
  {
    id: '5',
    title: 'Security & Best Practices',
    icon: '🔒',
    steps: [
      {
        id: '5-1',
        title: 'Enable AWS CloudTrail',
        description: 'Track all API calls and changes',
        details: `1. Go to CloudTrail service
2. Click "Create trail"
3. Trail name: "my-account-trail"
4. Storage location: Create new S3 bucket
5. Log file SSE-KMS encryption: Enabled (recommended)
6. CloudWatch Logs: Enabled
7. Management events: Read and Write
8. Data events: Optional (S3, Lambda)
9. Click "Create trail"

What CloudTrail logs:
- Who made API calls
- When they were made
- Source IP address
- Request parameters
- Response elements

💡 Use case: Security auditing, compliance, troubleshooting

View logs:
1. CloudTrail → Event history
2. Or check S3 bucket
3. Or use CloudWatch Logs Insights

⚠️ Important: Enable for all regions to track activity everywhere.`,
        estimatedTime: '10 minutes',
        difficulty: 'Easy'
      },
      {
        id: '5-2',
        title: 'Set Up Billing Alerts',
        description: 'Avoid surprise AWS bills',
        details: `1. Enable Billing Alerts:
   - Go to Billing Dashboard
   - Click "Billing preferences"
   - Check "Receive Billing Alerts"
   - Check "Receive Free Tier Usage Alerts"
   - Enter email address
   - Click "Save preferences"

2. Create Budget:
   - Go to AWS Budgets
   - Click "Create budget"
   - Budget type: Cost budget
   - Name: "Monthly Budget"
   - Period: Monthly
   - Budgeted amount: $10 (or your limit)
   - Click "Next"

3. Set up alerts:
   - Alert threshold: 80% of budgeted amount
   - Email: your email
   - Add another: 100% of budgeted amount
   - Click "Next" → "Create budget"

4. Monitor costs:
   - Go to Cost Explorer
   - View daily/monthly spending
   - Breakdown by service
   - Identify cost drivers

💰 Pro tip: Set multiple thresholds (50%, 80%, 100%, 120%) to catch overspending early.

Free Tier limits:
- Check "Free Tier" page regularly
- Be aware of service limits
- Common free tier: 750 hrs EC2, 5GB S3, 1M Lambda requests/month`,
        estimatedTime: '10 minutes',
        difficulty: 'Easy'
      },
      {
        id: '5-3',
        title: 'Implement Least Privilege Access',
        description: 'Give users only the permissions they need',
        details: `1. Create custom IAM policies:
   - Go to IAM → Policies
   - Click "Create policy"
   - Choose JSON or Visual editor
   - Define specific permissions
   - Example: S3 read-only access to specific bucket

Example policy:
\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::my-bucket",
        "arn:aws:s3:::my-bucket/*"
      ]
    }
  ]
}
\`\`\`

2. Create groups with policies:
   - IAM → Groups → Create group
   - Group name: "Developers"
   - Attach policies: Your custom policies
   - Add users to group

3. Use roles for services:
   - Don't hardcode credentials
   - Lambda, EC2, ECS should use IAM roles
   - Create role → Choose service → Attach policies

4. Regular audit:
   - IAM → Credential report
   - Review unused users/keys
   - Remove unnecessary permissions
   - Rotate access keys regularly

🛡️ Security principle: Start with minimal permissions, add only what's needed.`,
        estimatedTime: '20 minutes',
        difficulty: 'Medium'
      },
      {
        id: '5-4',
        title: 'Secure Your API Gateway',
        description: 'Protect your APIs from unauthorized access',
        details: `1. Add Authorization:

Option A: API Keys
   - API Gateway → Your API → API Keys
   - Create API key
   - Usage Plans → Create usage plan
   - Add rate limits (requests/second)
   - Add quota (requests/month)
   - Associate API key

Option B: AWS IAM
   - Method Request → Authorization: AWS_IAM
   - Clients must sign requests with AWS credentials

Option C: Cognito Authorizer
   - Authorizers → Create authorizer
   - Type: Cognito
   - Cognito User Pool: Select your pool
   - Token source: Authorization header
   - Method Request → Authorization: Your authorizer

2. Enable CORS (for web apps):
   - Actions → Enable CORS
   - Allow origins: https://yourdomain.com
   - Allow methods: GET, POST, etc.
   - Allow headers: Content-Type, Authorization

3. Set up throttling:
   - Stage → Settings
   - Rate: 1000 requests/second
   - Burst: 2000 requests

4. Add WAF (Web Application Firewall):
   - AWS WAF → Create web ACL
   - Add rules (IP filtering, SQL injection protection)
   - Associate with API Gateway stage

5. Enable CloudWatch Logs:
   - Settings → CloudWatch log format
   - Enable detailed metrics
   - Monitor for anomalies

🔐 Result: Multi-layered API security!`,
        estimatedTime: '25 minutes',
        difficulty: 'Medium'
      },
      {
        id: '5-5',
        title: 'Database Security Best Practices',
        description: 'Secure your RDS and DynamoDB',
        details: `For RDS:

1. Network isolation:
   - Place in private subnet
   - No public accessibility
   - Use VPN or bastion host for access

2. Security groups:
   - Allow only specific IPs/security groups
   - Port 3306 (MySQL) or 5432 (PostgreSQL)
   - Minimum required access

3. Encryption:
   - Enable encryption at rest
   - Use SSL/TLS for connections
   - Rotate master password regularly

4. Backups:
   - Enable automated backups (7-35 days)
   - Take manual snapshots before changes
   - Test restore procedures

5. Monitoring:
   - Enable Enhanced Monitoring
   - Set CloudWatch alarms
   - Review slow query logs

For DynamoDB:

1. Encryption:
   - Enabled by default
   - Use AWS KMS for key management

2. Access control:
   - Use IAM policies for fine-grained access
   - Enable point-in-time recovery
   - Set up DynamoDB Streams for change tracking

3. Backup:
   - Enable continuous backups
   - Create on-demand backups
   - Cross-region replication for DR

4. Monitoring:
   - CloudWatch metrics (read/write capacity)
   - Set alarms for throttling
   - Use DynamoDB Accelerator (DAX) for caching

🗄️ Remember: Data is your most valuable asset - protect it!`,
        estimatedTime: '30 minutes',
        difficulty: 'Medium'
      },
      {
        id: '5-6',
        title: 'Regular Security Audits',
        description: 'Maintain security over time',
        details: `Weekly Tasks:
1. Review CloudTrail logs for unusual activity
2. Check billing for unexpected charges
3. Monitor CloudWatch alarms

Monthly Tasks:
1. Rotate IAM access keys
2. Review IAM users and permissions
3. Check for unused resources
4. Update security groups and NACLs
5. Review VPC flow logs

Quarterly Tasks:
1. Audit all IAM policies
2. Review and update security policies
3. Test disaster recovery procedures
4. Update application dependencies
5. Security patch all systems

Tools to use:
1. **AWS Security Hub**
   - Central security dashboard
   - Automated compliance checks
   - Integrated findings from multiple services

2. **AWS Config**
   - Track resource configurations
   - Compliance rules
   - Change notifications

3. **AWS Trusted Advisor**
   - Security recommendations
   - Cost optimization
   - Performance improvements
   - Check: Security → MFA, exposed keys, etc.

4. **AWS Inspector**
   - Automated security assessment
   - Vulnerability scanning
   - Network accessibility analysis

5. **GuardDuty**
   - Threat detection service
   - Machine learning-based
   - Monitors for malicious activity

Enable these services:
\`\`\`bash
aws guardduty create-detector --enable
aws securityhub enable-security-hub
aws config put-configuration-recorder --configuration-recorder name=default,roleARN=arn:aws:iam::account:role/config-role
\`\`\`

📋 Checklist: Create a security audit schedule and stick to it!`,
        estimatedTime: '1-2 hours monthly',
        difficulty: 'Medium'
      }
    ]
  },
  {
    id: '6',
    title: 'Monitoring & Optimization',
    icon: '📊',
    steps: [
      {
        id: '6-1',
        title: 'Set Up CloudWatch Dashboards',
        description: 'Visualize your application metrics',
        details: `1. Go to CloudWatch service
2. Click "Dashboards" → "Create dashboard"
3. Dashboard name: "MyApp-Production"
4. Add widgets:

Widget 1: EC2 CPU Utilization
   - Widget type: Line graph
   - Metrics: EC2 → Per-Instance Metrics → CPUUtilization
   - Select your instances
   - Period: 5 minutes
   - Statistic: Average

Widget 2: Lambda Invocations
   - Metrics: Lambda → By Function Name
   - Select: Invocations, Errors, Duration
   - View all functions

Widget 3: API Gateway Requests
   - Metrics: API Gateway → ApiName
   - Select: Count, 4XXError, 5XXError, Latency

Widget 4: RDS Database Connections
   - Metrics: RDS → Per-Database Metrics
   - Select: DatabaseConnections, CPUUtilization

5. Customize layout:
   - Drag widgets to arrange
   - Resize as needed
   - Add text widgets for notes

6. Save dashboard

7. Auto-refresh:
   - Set refresh interval (1 min, 5 min, etc.)

💡 Tip: Create separate dashboards for different environments (dev, staging, prod).`,
        estimatedTime: '20 minutes',
        difficulty: 'Easy'
      },
      {
        id: '6-2',
        title: 'Configure CloudWatch Alarms',
        description: 'Get notified of issues automatically',
        details: `1. Create SNS Topic first:
   - Go to SNS (Simple Notification Service)
   - Topics → Create topic
   - Type: Standard
   - Name: "AlertNotifications"
   - Create subscriptions → Protocol: Email
   - Enter your email → Confirm subscription

2. Create CloudWatch Alarms:

High CPU Alarm:
   - CloudWatch → Alarms → Create alarm
   - Select metric: EC2 → CPUUtilization
   - Statistic: Average
   - Period: 5 minutes
   - Threshold: Greater than 80%
   - Datapoints: 2 out of 2
   - Action: Send notification to SNS topic
   - Alarm name: "High-CPU-Usage"

High Error Rate:
   - Metric: Lambda → Errors
   - Threshold: Greater than 10
   - Period: 1 minute

Low Disk Space:
   - Metric: EC2 → DiskSpaceUsed
   - Threshold: Greater than 80%

API Latency:
   - Metric: API Gateway → Latency
   - Threshold: Greater than 1000ms (1 second)

3. Test alarms:
   - Alarm → Actions → Test alarm
   - Check email notification

4. Alarm states:
   - OK: Normal operation
   - ALARM: Threshold breached
   - INSUFFICIENT_DATA: Not enough data

📧 You'll now get email alerts when issues occur!`,
        estimatedTime: '30 minutes',
        difficulty: 'Medium'
      },
      {
        id: '6-3',
        title: 'Implement Application Logging',
        description: 'Centralized logging with CloudWatch Logs',
        details: `1. For Lambda functions:
   - Automatic CloudWatch Logs integration
   - Use console.log() in Node.js
   - Logs appear in: CloudWatch Logs → /aws/lambda/function-name

2. For EC2:
   - Install CloudWatch Agent

\`\`\`bash
# Download agent
wget https://s3.amazonaws.com/amazoncloudwatch-agent/amazon_linux/amd64/latest/amazon-cloudwatch-agent.rpm

# Install
sudo rpm -U ./amazon-cloudwatch-agent.rpm

# Configure
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard

# Start agent
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -a fetch-config -m ec2 -s
\`\`\`

3. Configure log groups:
   - CloudWatch → Log groups
   - Set retention period (7 days, 30 days, never expire)
   - Create metric filters

4. Search logs:
   - Log group → Search
   - Filter pattern examples:
     - [ERROR] - find all errors
     - [timestamp, request_id, level, msg] - structured logs
     - Search for specific text

5. Use CloudWatch Logs Insights:
\`\`\`
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 20
\`\`\`

Advanced queries:
\`\`\`
fields @timestamp, statusCode, latency
| stats avg(latency) by statusCode
\`\`\`

6. Export logs:
   - S3 for long-term storage
   - Elasticsearch for advanced search
   - Set up exports in Log Groups → Actions

📝 Structured logging example:
\`\`\`javascript
console.log(JSON.stringify({
  timestamp: new Date().toISOString(),
  level: 'INFO',
  requestId: context.requestId,
  message: 'User login successful',
  userId: user.id
}));
\`\`\``,
        estimatedTime: '30 minutes',
        difficulty: 'Medium'
      },
      {
        id: '6-4',
        title: 'Cost Optimization Strategies',
        description: 'Reduce your AWS bill',
        details: `1. Right-size your resources:
   - Use AWS Compute Optimizer
   - Recommendations for: EC2, Lambda, EBS
   - Downsize over-provisioned instances

2. Use Reserved Instances:
   - 1-year or 3-year commitment
   - Save up to 75% vs on-demand
   - Best for: Predictable workloads
   - EC2 Reserved Instances
   - RDS Reserved Instances

3. Use Spot Instances:
   - Save up to 90% vs on-demand
   - Best for: Fault-tolerant, flexible workloads
   - Not for production databases

4. Auto Scaling:
   - Scale down during low traffic
   - Scale up during high traffic
   - Only pay for what you use

5. S3 Storage Classes:
   - Frequently accessed: S3 Standard
   - Infrequent access: S3 Standard-IA (cheaper)
   - Archive: S3 Glacier (very cheap)
   - Set lifecycle policies:

\`\`\`json
{
  "Rules": [{
    "Id": "ArchiveOldFiles",
    "Status": "Enabled",
    "Transitions": [
      {
        "Days": 30,
        "StorageClass": "STANDARD_IA"
      },
      {
        "Days": 90,
        "StorageClass": "GLACIER"
      }
    ]
  }]
}
\`\`\`

6. Delete unused resources:
   - Unused EBS volumes
   - Old snapshots
   - Unattached Elastic IPs
   - Stopped EC2 instances (still charged for EBS)

7. Use AWS Cost Explorer:
   - Analyze spending patterns
   - Identify cost drivers
   - Forecast future costs

8. Lambda optimization:
   - Right-size memory allocation
   - Reduce cold starts
   - Use Provisioned Concurrency wisely

9. Enable S3 Transfer Acceleration:
   - Only if you need it
   - Disable if not used (extra cost)

10. Use CloudFront:
   - Reduce origin requests
   - Lower data transfer costs
   - Cache static content

💰 Monthly savings check:
- Review Cost Explorer
- Check Trusted Advisor
- Implement recommendations

Quick wins:
✓ Delete old snapshots
✓ Stop unused EC2 instances
✓ Set up S3 lifecycle policies
✓ Enable RDS auto-stop (dev environments)`,
        estimatedTime: '45 minutes',
        difficulty: 'Medium'
      }
    ]
  }
];
