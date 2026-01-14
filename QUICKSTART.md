# Quick Start Guide

## 🚀 Running Your Django Project

### 1. Start the Development Server
```bash
python manage.py runserver
```

The server will start at `http://127.0.0.1:8000`

### 2. Access the Application

**Home Page**: http://localhost:8000/
- Features showcase
- Modern hero section
- Call-to-action buttons

**Components Page**: http://localhost:8000/components/
- Button examples
- Card layouts
- Form showcase
- Alert messages

**API Endpoint**: http://localhost:8000/api/status/
- JSON status response

## 📁 Project Tour

### Templates
- **base/base.html** - Main layout with header and footer
- **pages/home.html** - Landing page with features
- **pages/components.html** - Component showcase

### Static Files
- **css/style.css** - Main design system (1000+ lines)
- **css/components.css** - Reusable component styles
- **js/main.js** - Client-side interactions and UX enhancements

### Core Application
- **core/views.py** - HomeView, ComponentsView, api_status
- **core/urls.py** - URL routing

## 🎨 Design System Features

### Colors
- Primary: `#3498db` (Blue)
- Success: `#2ecc71` (Green)
- Danger: `#e74c3c` (Red)
- Warning: `#f39c12` (Orange)

### Spacing (8px Grid)
- Use CSS variables: `var(--spacing-md)`, `var(--spacing-lg)`, etc.

### Components
- Buttons: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-large`
- Cards: `.card`, `.card-title`, `.card-content`
- Forms: `.form-group`, `.form-input`, `.form-label`
- Alerts: `.alert`, `.alert-success`, `.alert-danger`

## ♿ Accessibility Features

✅ Semantic HTML
✅ ARIA labels
✅ Keyboard navigation (Enter/Space on buttons)
✅ Focus indicators (blue outline)
✅ Color contrast (WCAG AA)
✅ Screen reader support
✅ Reduced motion support

## 🔧 Customization

### Change Colors
Edit `:root` variables in `static/css/style.css`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... */
}
```

### Add New Pages
1. Create view in `core/views.py`
2. Add URL in `core/urls.py`
3. Create template in `templates/pages/`
4. Extend `base/base.html`

### Add New Components
1. Create `.btn-custom` or `.card-custom` in `static/css/components.css`
2. Use in templates
3. Add JavaScript interactions in `static/js/main.js` if needed

## 🎯 Key Features Implemented

- ✨ **No Database** - Stateless application
- 📱 **Responsive Design** - Mobile-first approach
- ⚡ **Performance** - Minimal CSS/JS
- ♿ **Accessible** - WCAG 2.1 AA compliant
- 🎨 **Modern UI** - Professional design system
- 🔒 **Secure** - Security headers configured
- 📊 **Modern Stack** - Django 5.0 + Python 3.14

## 📖 Django Management Commands

```bash
# Run development server
python manage.py runserver

# Check project configuration
python manage.py check

# Collect static files
python manage.py collectstatic

# Shell for testing
python manage.py shell

# Help on any command
python manage.py help [command]
```

## 🌐 Environment Variables

Copy `.env.example` to `.env` and customize:
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

## 📚 Learning Resources

- Django Docs: https://docs.djangoproject.com/
- Web Accessibility (WCAG): https://www.w3.org/WAI/
- CSS Design System: https://www.intercom.com/design-system
- UX Principles: https://lawsofux.com/

## 💡 Tips

1. **Edit CSS variables** for quick theme changes
2. **Use utility classes** like `.mb-lg`, `.text-center`, `.font-bold`
3. **Test accessibility** with keyboard navigation (Tab key)
4. **Inspect with DevTools** - check mobile responsiveness
5. **Check Console** - JavaScript enhancements logged

## 🐛 Troubleshooting

**Port 8000 already in use?**
```bash
python manage.py runserver 8001
```

**Static files not loading?**
```bash
python manage.py collectstatic --noinput
```

**Need to restart server?**
Just press `Ctrl+C` and run `python manage.py runserver` again

## 🎉 Next Steps

1. Explore the components page
2. Customize colors and typography
3. Add more pages and views
4. Integrate with an API
5. Deploy to production

Enjoy building! 🚀
