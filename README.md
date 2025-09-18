# Reflectly - AI-Powered Meeting Analysis Platform

**Tagline: See Your Meetings Like Never Before.**

Reflectly uses real-time AI facial expression analysis and post-meeting insights to provide objective communication effectiveness feedback during video calls.

## Core Problem We're Solving

In today's remote-first world, video meetings are essential, but they lack a crucial element: objective, real-time feedback. Professionals like sales representatives, coaches, managers, and public speakers have no easy way to gauge audience engagement or assess their own communication effectiveness beyond subjective feelings. This makes it difficult to improve, adapt, and connect with their audience.

## Our Solution: The C-Cognition Engine

Reflectly is a web-based meeting analysis platform that addresses this problem head-on. Our submission for EncodeHack focuses on the core technical pillar of this platform: the **C-Cognition Engine**, a system that provides real-time, AI-powered insights through advanced facial expression analysis.

While you talk, our engine watches you, providing a live stream of data that tells you what emotions you are conveying.

This project was developed for the EncodeHack hackathon.

## ✨ Key Features

- **Real-time Expression Analysis (C-Cognition Engine)**: The core of the platform. It uses Google's MediaPipe to analyze a user's face and provides a continuous stream of data on detected expressions like 'Happy', 'Focused', 'Surprised', and even complex derived emotions like 'Confused'.
- **Live Video Integration**: Seamlessly integrates with the Daily.co video conferencing service to provide a stable, real-time video and audio stream.
- **Interactive Dashboard**: Displays the dominant expression and a detailed breakdown of all analyzed emotions with real-time score updates.
- **Modern Tech Stack**: Built with a robust, modern, and scalable technology stack ideal for web applications.

## 🛠️ Tech Stack

- **Frontend**: Next.js, React, TypeScript
- **UI**: Tailwind CSS, Shadcn UI
- **Real-time Video/Audio**: Daily.co SDK
- **Facial Expression Analysis**: Google MediaPipe (tasks-vision)
- **Backend/Database**: Supabase (Note: Used for auth and data models, but not fully integrated in the demo).
- **Local HTTPS**: `mkcert` for secure local development.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Homebrew](https://brew.sh/) (for macOS users)

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/dogamujde/EncodeHack.git
cd EncodeHack
```

### 2. Install Dependencies

Navigate to the web application's directory and install the required npm packages.

```bash
cd web-app
npm install
```

### 3. Set Up Local HTTPS Environment

For the application to access the webcam securely within the Daily.co iframe, you must run it over HTTPS. We use `mkcert` to create trusted local SSL certificates.

**a. Install `mkcert`** (if you don't have it):
This command also installs `nss` which is required for Firefox support.

```bash
brew install mkcert nss
```

**b. Create and Install a Local Certificate Authority (CA)**:
This step might require your system password.

```bash
mkcert -install
```

**c. Generate Certificates for `localhost`**:
This command will create `localhost.pem` and `localhost-key.pem` in your `web-app` directory.

```bash
mkcert localhost
```

### 4. Running the Application

We use a custom Node.js server to serve the Next.js application over HTTPS with the certificates you just created.

To start the server, run the following command from the `web-app` directory:

```bash
npm run dev:https
```

You should see a confirmation message in your terminal:
`> Ready on https://localhost:3001`

Now, open your browser and navigate to **[https://localhost:3001](https://localhost:3001)**.

## ⚙️ How It Works - The Technical Details

The application's core functionality revolves around capturing a video stream from a live call and processing it in real-time.

1.  **Custom HTTPS Server (`server.js`)**: Since `next dev` doesn't support HTTPS out of the box, we use a simple Node.js server. It reads the `localhost.pem` certificates and wraps the Next.js app in an `https` server.

2.  **Live Meeting Page (`/live-meeting`)**: This is the main page where the magic happens. It orchestrates the different components.

3.  **Daily.co Integration (`DailyCall` component)**:
    - This component is responsible for creating and managing the Daily.co iframe.
    - Upon joining the call, it's configured to start with the camera on (`startVideoOff: false`).
    - When the local participant's video track starts, it emits a `'track-started'` event. The component captures the `MediaStreamTrack` from this event.

4.  **Piping the Video Stream for Analysis**:
    - The `DailyCall` component uses a callback prop (`onLocalVideoTrack`) to pass the captured `MediaStreamTrack` up to the `LiveMeetingPage`.
    - The `LiveMeetingPage` then takes this track and attaches it to a hidden `<video>` element on the page. This is a crucial step, as MediaPipe requires a `<video>` element to process.

5.  **Real-time Analysis (`useFaceExpressions` hook)**:
    - This custom hook is the heart of our C-Cognition engine.
    - It initializes the MediaPipe `FaceLandmarker`.
    - It runs a continuous prediction loop using `requestAnimationFrame` on the hidden `<video>` element.
    - In each frame, it analyzes the facial blendshapes, applies smoothing logic to stabilize the results, and determines the dominant and active expressions.
    - To optimize performance, it only triggers a React state update if the detected expressions have meaningfully changed, preventing excessive re-renders.

This architecture effectively creates a pipeline: `Daily.co` -> `MediaStreamTrack` -> `Hidden <video> element` -> `MediaPipe Analysis` -> `React UI`, allowing us to perform complex, real-time analysis on a third-party video stream. 