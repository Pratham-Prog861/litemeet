# LiteMeet - Premium Video Conferencing Platform

> **LiteMeet** is a high-performance, secure, and aesthetically pleasing video conferencing application designed to provide a seamless meeting experience. Built with modern web technologies, it offers crystal-clear video, low-latency audio, and a suite of collaboration tools.

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-cyan?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🚀 Features

- **High-Definition Video & Audio**: Powered by WebRTC for peer-to-peer streaming with minimal latency.
- **Real-time Messaging**: Integrated chat functionality using Socket.IO for instant communication during meetings.
- **Screen Sharing**: Seamlessly share your screen with other participants for presentations and collaboration.
- **Secure Authentication**: Enterprise-grade authentication provided by Clerk.
- **Modern UI/UX**: A fully responsive, dark-themed interface built with Tailwind CSS and shadcn/ui, featuring glassmorphism and smooth animations.
- **Meeting Management**: Create instant meetings or join existing ones via unique meeting codes.
- **Smart Layouts**: Dynamic video grids that adapt to the number of participants.

## 🛠️ Technology Stack

### Frontend

- **Framework**: [React](https://react.dev/) (TypeScript)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/), Tailwind Animate
- **State Management**: React Hooks & Context API
- **Real-time Communication**: [Socket.IO Client](https://socket.io/), [Simple-Peer](https://github.com/feross/simple-peer) (WebRTC)

### Backend

- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **Server**: Uvicorn (ASGI)
- **WebSocket**: [python-socketio](https://python-socketio.readthedocs.io/)
- **Database**: MongoDB (for user metadata and meeting logs)

## 🏗️ Architecture

LiteMeet employs a hybrid architecture:

1. **Signaling Server**: The FastAPI backend acts as a signaling server using Socket.IO to exchange SDP (Session Description Protocol) and ICE candidates between clients.
2. **Peer-to-Peer Mesh**: Once the connection is established, video and audio streams are transmitted directly between clients using WebRTC, ensuring privacy and low latency.
3. **REST API**: Handles meeting creation, validation, and user management.

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18+)
- Python (v3.9+)
- MongoDB instance (local or Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/pratham-prog861/litemeet.git
cd litemeet
```

### 2. Backend Setup

Navigate to the server directory and set up the Python environment.

```bash
cd server
# Create virtual environment
python -m venv venv
# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Create a `.env` file in the `server` directory:

```env
MONGO_URI=your_mongodb_connection_string
CLERK_PEM_PUBLIC_KEY=your_clerk_pem_public_key
```

Run the server:

```bash
python -m uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup

Navigate to the client directory.

```bash
cd ../client
# Install dependencies
npm install
```

Create a `.env.local` file in the `client` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ by Pratham Darji
</p>
