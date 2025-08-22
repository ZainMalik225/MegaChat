# WhatsApp Clone - Instant Messaging App

A fully functional, professional-looking instant messaging application built with Next.js, TypeScript, Tailwind CSS, and Firebase. This app replicates the core functionality of WhatsApp with a modern, responsive design.

## Features

- 🔐 **User Authentication** - Email/password signup and login
- 💬 **Real-time Messaging** - Instant message delivery using Firebase
- 👥 **Conversation Management** - Create and manage multiple chat conversations
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful interface built with Shadcn UI components
- ⚡ **Real-time Updates** - Live conversation updates and message synchronization
- 🔍 **Search Functionality** - Search through conversations
- 📤 **Message Sending** - Send text messages with typing indicators
- 👤 **User Profiles** - User avatars and profile management
- 🚪 **Session Management** - Secure logout and session handling

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI Components**: Shadcn UI, Radix UI primitives
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **State Management**: React Context API

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project with Authentication and Firestore enabled

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd whatsapp-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase configuration

4. **Configure Firebase**
   - Update the Firebase configuration in `src/lib/firebase.ts` with your project details
   - The current configuration uses the provided Firebase keys

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Firebase Setup

### Authentication
- Go to Firebase Console > Authentication > Sign-in method
- Enable Email/Password authentication
- Set up any additional authentication methods if needed

### Firestore Database
- Go to Firebase Console > Firestore Database
- Create database in test mode (for development)
- Set up security rules for production use

### Security Rules (Optional)
```javascript
// Firestore security rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /conversations/{conversationId} {
      allow read, write: if request.auth != null && 
        request.auth.uid in resource.data.participants;
      
      match /messages/{messageId} {
        allow read, write: if request.auth != null && 
          request.auth.uid in get(/databases/$(database)/documents/conversations/$(conversationId)).data.participants;
      }
    }
  }
}
```

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Main page component
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   │   ├── button.tsx     # Button component
│   │   ├── input.tsx      # Input component
│   │   ├── avatar.tsx     # Avatar component
│   │   ├── scroll-area.tsx # Scroll area component
│   │   └── separator.tsx  # Separator component
│   ├── Login.tsx          # Authentication component
│   ├── Sidebar.tsx        # Conversations sidebar
│   ├── ChatArea.tsx       # Main chat interface
│   ├── ChatLayout.tsx     # Chat layout wrapper
│   └── NewChatModal.tsx   # New conversation modal
├── contexts/               # React contexts
│   ├── AuthContext.tsx    # Authentication context
│   └── ChatContext.tsx    # Chat management context
└── lib/                    # Utility functions
    ├── firebase.ts        # Firebase configuration
    └── utils.ts           # Helper functions
```

## Usage

### Getting Started
1. **Sign Up/Login**: Create a new account or sign in with existing credentials
2. **Start a New Chat**: Click the "+" button in the sidebar to create a new conversation
3. **Send Messages**: Type your message and press Enter or click the send button
4. **Switch Conversations**: Click on any conversation in the sidebar to switch chats
5. **Logout**: Use the logout button in the bottom-left corner

### Features in Detail

#### Authentication
- Secure email/password authentication
- Automatic session management
- Protected routes and components

#### Messaging
- Real-time message delivery
- Message timestamps
- Typing indicators
- Message status (sent/delivered)

#### Conversations
- Multiple concurrent conversations
- Last message preview
- Conversation timestamps
- Easy conversation switching

#### UI/UX
- Responsive design for all screen sizes
- Smooth animations and transitions
- Intuitive navigation
- Professional WhatsApp-like appearance

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Component-based architecture

### Adding New Features
1. Create new components in `src/components/`
2. Add new contexts if needed in `src/contexts/`
3. Update Firebase security rules if adding new collections
4. Test thoroughly across different screen sizes

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables for Firebase
4. Deploy automatically

### Other Platforms
- Netlify
- Firebase Hosting
- AWS Amplify
- Any platform supporting Next.js

## Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the Firebase documentation
- Review Next.js documentation

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Shadcn UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Backend powered by [Firebase](https://firebase.google.com/)