# 💕 Romantic Photobooth

A beautiful, interactive web-based photobooth application designed for couples and romantic occasions. Capture, customize, and share your special moments with artistic filters, stickers, and print options.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.19-38bdf8)

## ✨ Features

### 📸 Photo Capture
- **Live Camera Access**: Real-time camera preview with HD quality support
- **Self-Timer**: Set countdown timer (3s, 5s, 10s) for hands-free capture
- **Image Upload**: Upload existing photos to customize and enhance
- **Multiple Capture Modes**: Take unlimited photos with easy retake options

### 🎨 Photo Customization
- **Artistic Filters**: 
  - Original
  - Vintage Blush (sepia tones with warm hues)
  - Golden Hour (enhanced brightness and saturation)
  - Soft B&W (elegant black and white)
  - Dreamy Mist (soft, ethereal effect)
- **Romantic Stickers**: Add heart emojis, roses, sparkles, and couple icons
- **Interactive Editing**: Drag, rotate, and scale stickers for perfect placement

### 🖼️ Memory Gallery
- **Photo Management**: View all captured memories in an organized gallery
- **Favorites System**: Mark and filter your favorite photos
- **Photo Preview**: Full-screen photo viewer with detailed information
- **Delete Options**: Remove unwanted photos easily
- **Persistent Storage**: Photos saved using React Context (client-side)

### 📤 Sharing & Export
- **Instagram Share**: Direct integration for sharing to Instagram
- **Download Options**: Save photos to your device
- **High-Quality Export**: Maintains image quality during download

### 🖨️ Print Services
- **Physical Prints**: Order professional prints of your photos
- **Print Styles**: 
  - Glossy finish
  - Matte finish
  - Textured finish
- **Flexible Quantities**: Order 1-10 bundles
- **Secure Checkout**: Complete payment processing interface
- **Shipping Integration**: Delivery address management

## 🚀 Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm or yarn package manager
- Modern web browser with camera access

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd romanticbooth
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
romanticbooth/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page (photobooth)
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── checkout/            # Print checkout page
│   ├── gallery/             # Memory gallery page
│   └── share/               # Share page
├── components/              # React components
│   ├── RomanticPhotobooth.tsx    # Main photobooth component
│   ├── MemoryGallery.tsx         # Gallery view component
│   ├── PrintCheckout.tsx         # Print ordering component
│   └── InstagramShareModal.tsx   # Instagram sharing modal
├── context/                 # React Context
│   └── PhotoContext.tsx     # Global photo state management
├── public/                  # Static assets
└── package.json            # Project dependencies
```

## 🛠️ Technologies Used

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework with App Router
- **UI Library**: [React 19](https://react.dev/) - Latest React with concurrent features
- **Language**: [TypeScript 5](https://www.typescriptlang.org/) - Type-safe development
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) - Utility-first CSS framework
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon library
- **State Management**: React Context API - Global state for photos
- **Camera Access**: WebRTC MediaDevices API - Browser camera integration

## 🎯 Key Features Breakdown

### Photo Context (Global State)
The application uses React Context to manage photos across all pages:
- Add new photos
- Delete photos
- Toggle favorites
- Persist photo data across navigation

### Responsive Design
- Mobile-first approach
- Adaptive layouts for tablets and desktops
- Touch-friendly controls
- Optimized camera preview for different screen sizes

### Performance Optimizations
- Client-side rendering for interactive features
- Efficient state management
- Optimized image handling
- Smooth animations with Tailwind CSS

## 📱 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: Camera access requires HTTPS in production environments (except localhost).

## 🎨 Customization

### Adding New Filters
Edit the `FILTERS` array in `components/RomanticPhotobooth.tsx`:

```typescript
const FILTERS: FilterType[] = [
    { id: 'custom', name: 'Custom Filter', css: 'brightness(1.2) contrast(1.1)' },
    // Add more filters...
];
```

### Modifying Stickers
Update the `STICKER_OPTIONS` array in `components/RomanticPhotobooth.tsx`:

```typescript
const STICKER_OPTIONS = ['❤️', '💕', '✨', '🆕'];
```

### Styling
The project uses Tailwind CSS. Modify `tailwind.config.ts` to customize the design system:
- Color palette
- Typography
- Spacing
- Animations

## 🔒 Privacy & Security

- All photo processing happens client-side (browser)
- No photos are uploaded to servers unless explicitly shared
- Camera access requires user permission
- Photos stored in browser memory (session-based)

## 📄 License

This project is private and not licensed for public use.

## 🤝 Contributing

This is a private project. For contributions or suggestions, please contact the project owner.

## 🐛 Known Issues

- Photos are stored in client-side memory and will be lost on page refresh
- Camera access may not work on some older browsers
- Print checkout is a UI prototype (payment integration not implemented)

## 🔮 Future Enhancements

- [ ] Backend integration for photo storage
- [ ] User authentication and accounts
- [ ] Social media integration (Facebook, Twitter)
- [ ] Advanced editing tools (crop, rotate, adjust brightness)
- [ ] Photo collages and templates
- [ ] Event mode for weddings and parties
- [ ] QR code sharing
- [ ] Real payment processing
- [ ] Photo albums and collections

## 📧 Support

For questions or issues, please open an issue in the repository or contact the development team.

---

Made with ❤️ for capturing romantic moments
