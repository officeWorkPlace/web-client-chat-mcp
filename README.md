# MCP Desktop Client

A cross-platform desktop application for interacting with Model Context Protocol (MCP) servers. Built with React, TypeScript, Electron, and Tailwind CSS.

## Architecture

```
Desktop UI (Electron/React) ←→ WebSocket ←→ MCP-CLIENT (Python) ←→ stdio ←→ MCP Servers
```

The application consists of two main components:

1. **Desktop UI**: Modern React application running in Electron
2. **WebSocket Server**: Python server that bridges the UI with your existing MCP-CLIENT

## Prerequisites

- Node.js 16+ (for the desktop UI)
- Python 3.8+ (for the WebSocket server)
- Your existing MCP-CLIENT setup at `G:\Software G\MCP\python\MCP-CLIENT`

## Installation

### 1. Install Desktop UI Dependencies

```bash
cd "G:\Software G\MCP\UI"
npm install
```

### 2. Install WebSocket Server Dependencies

The WebSocket server uses your existing MCP-CLIENT dependencies. Make sure your MCP-CLIENT is properly set up:

```bash
cd "G:\Software G\MCP\python\MCP-CLIENT"
# If using uv (recommended)
uv sync
# Add websockets dependency
uv add websockets

# Or using pip
pip install websockets
```

## Running the Application

### Step 1: Start the WebSocket Server

First, start the WebSocket server that connects to your MCP servers:

```bash
cd "G:\Software G\MCP\python\MCP-CLIENT"
python start_websocket_server.py
```

You should see:
```
🚀 Starting MCP WebSocket Server...
📋 Architecture: UI <-WebSocket-> MCP-Client <-stdio-> MCP-Servers
🌐 Default WebSocket URL: ws://localhost:8765
🔄 Press Ctrl+C to stop the server
------------------------------------------------------------
MCP WebSocket Server started on ws://localhost:8765
```

### Step 2: Start the Desktop UI

In a new terminal, start the desktop application:

```bash
cd "G:\Software G\MCP\UI"

# For development
npm run electron-dev

# Or build and run
npm run build
npm run electron
```

## Development

### Available Scripts

- `npm start` - Start React development server
- `npm run build` - Build React app for production
- `npm run electron` - Run Electron app
- `npm run electron-dev` - Run Electron app in development mode
- `npm run electron-build` - Build Electron app for distribution

### Project Structure

```
MCP-UI/
├── public/
│   ├── electron.js          # Electron main process
│   ├── preload.js           # Electron preload script
│   └── index.html           # HTML template
├── src/
│   ├── components/          # React components
│   │   └── Layout/
│   ├── contexts/            # React contexts
│   │   ├── MCPContext.tsx   # WebSocket connection management
│   │   ├── ChatContext.tsx  # Chat state management
│   │   └── ThemeContext.tsx # Theme management
│   ├── pages/              # Page components
│   │   ├── Chat.tsx        # Main chat interface
│   │   ├── Settings.tsx    # Settings page
│   │   ├── ServerStatus.tsx # Server monitoring
│   │   └── About.tsx       # About page
│   ├── types/              # TypeScript definitions
│   └── App.tsx             # Main app component
└── tailwind.config.js      # Tailwind configuration
```

## Features

### ✅ Implemented Features

- **Real-time WebSocket Communication**: Seamless connection between UI and MCP-CLIENT
- **Multi-server Support**: Connect to multiple MCP servers simultaneously
- **AI-powered Chat Interface**: Interactive chatbot with markdown support
- **Dark/Light Theme**: System-aware theme switching
- **Server Monitoring**: Real-time health checks and status monitoring
- **Cross-platform**: Native desktop experience on Windows, macOS, and Linux
- **Responsive Design**: Modern UI with Tailwind CSS
- **Error Handling**: Comprehensive error handling and user feedback

### 🔄 Advanced Features (Future)

- **Server Configuration UI**: Add/remove/configure MCP servers from the UI
- **Tool Inspector**: Browse and test individual MCP tools
- **Chat History**: Persistent conversation history
- **Export/Import**: Save and load chat conversations
- **Custom Themes**: User-defined color schemes
- **Plugins**: Extensible architecture for custom functionality

## Configuration

### WebSocket URL

The default WebSocket URL is `ws://localhost:8765`. You can change this by setting the environment variable:

```bash
REACT_APP_MCP_WS_URL=ws://your-custom-host:port
```

### MCP Server Configuration

Configure your MCP servers in your existing `configs/mcp_servers.json` file. The WebSocket server will automatically connect to all enabled servers.

## Troubleshooting

### Common Issues

1. **Connection Failed**: Make sure the WebSocket server is running before starting the UI
2. **Port Already in Use**: Change the WebSocket port using `--port` flag
3. **MCP Servers Not Loading**: Check your MCP-CLIENT configuration and logs

### Debug Mode

Start the WebSocket server in debug mode for detailed logging:

```bash
python start_websocket_server.py --debug
```

Start the Electron app with dev tools open:

```bash
npm run electron-dev
```

## Building for Distribution

### Create Installer

```bash
npm run dist
```

This will create installers for your current platform in the `dist` folder.

### Cross-platform Build

For cross-platform builds, see the [Electron Builder documentation](https://www.electron.build/).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support:

1. Check the troubleshooting section
2. Review logs in the console/terminal
3. Ensure all prerequisites are installed
4. Verify MCP server configurations

---

**🎉 Enjoy your new MCP Desktop Client!**

The application provides a modern, native desktop experience for interacting with your MCP servers, complete with real-time monitoring, AI-powered chat, and a beautiful user interface.
