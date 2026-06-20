---
name: tailwind-components
description: Reusable Tailwind CSS component patterns for this project
---

# Tailwind Components

Canonical class combinations for shared UI components. Use these verbatim across all pages to maintain visual consistency.

---

## Navigation Bar

```html
<nav class="bg-white shadow-md fixed top-0 left-0 w-full z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <a href="/" class="text-2xl font-bold text-indigo-600">AI Vibe</a>

      <!-- Desktop Menu -->
      <div class="hidden md:flex space-x-8">
        <a href="/" class="text-gray-700 hover:text-indigo-600 font-medium transition">Home</a>
        <a href="/about.html" class="text-gray-700 hover:text-indigo-600 font-medium transition">About</a>
        <a href="/services.html" class="text-gray-700 hover:text-indigo-600 font-medium transition">Services</a>
        <a href="/contact.html" class="text-gray-700 hover:text-indigo-600 font-medium transition">Contact</a>
      </div>

      <!-- Mobile Toggle -->
      <button id="menu-toggle" class="md:hidden text-gray-700 focus:outline-none">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden pb-4 space-y-2">
      <a href="/" class="block text-gray-700 hover:text-indigo-600 font-medium">Home</a>
      <a href="/about.html" class="block text-gray-700 hover:text-indigo-600 font-medium">About</a>
      <a href="/services.html" class="block text-gray-700 hover:text-indigo-600 font-medium">Services</a>
      <a href="/contact.html" class="block text-gray-700 hover:text-indigo-600 font-medium">Contact</a>
    </div>
  </div>
</nav>
```

**jQuery toggle:**
```js
$('#menu-toggle').click(function () {
  $('#mobile-menu').toggleClass('hidden');
});
```

---

## Hero Section

```html
<section class="bg-gradient-to-br from-indigo-600 to-purple-700 text-white pt-32 pb-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
      Build Smarter with AI
    </h1>
    <p class="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto mb-10">
      We deliver cutting-edge AI solutions that transform your business operations and drive growth.
    </p>
    <a href="/contact.html" class="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-indigo-50 transition">
      Get Started
    </a>
  </div>
</section>
```

---

## Service Card

```html
<div class="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition">
  <div class="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
    <!-- Icon -->
    <svg class="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
    </svg>
  </div>
  <h3 class="text-xl font-bold text-gray-900 mb-3">AI Strategy</h3>
  <p class="text-gray-600 leading-relaxed">
    Custom AI roadmaps aligned with your business goals and existing infrastructure.
  </p>
</div>
```

**Grid layout for cards:**
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <!-- cards here -->
</div>
```

---

## Contact Form

```html
<form class="space-y-6">
  <div>
    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
    <input type="text" id="name" name="name" required
      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
  </div>
  <div>
    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
    <input type="email" id="email" name="email" required
      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
  </div>
  <div>
    <label for="message" class="block text-sm font-medium text-gray-700 mb-1">Message</label>
    <textarea id="message" name="message" rows="5" required
      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"></textarea>
  </div>
  <button type="submit"
    class="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition shadow-md">
    Send Message
  </button>
</form>
```

**jQuery validation:**
```js
$('form').submit(function (e) {
  let valid = true;
  $(this).find('[required]').each(function () {
    if (!$(this).val().trim()) {
      valid = false;
      $(this).addClass('border-red-500');
    } else {
      $(this).removeClass('border-red-500');
    }
  });
  if (!valid) e.preventDefault();
});
```

---

## Footer

```html
<footer class="bg-gray-900 text-gray-400">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Brand -->
      <div>
        <h3 class="text-white text-xl font-bold mb-4">AI Vibe</h3>
        <p class="text-sm leading-relaxed">Empowering businesses with intelligent AI solutions.</p>
      </div>
      <!-- Links -->
      <div>
        <h4 class="text-white font-semibold mb-4">Quick Links</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="/" class="hover:text-white transition">Home</a></li>
          <li><a href="/about.html" class="hover:text-white transition">About</a></li>
          <li><a href="/services.html" class="hover:text-white transition">Services</a></li>
          <li><a href="/contact.html" class="hover:text-white transition">Contact</a></li>
        </ul>
      </div>
      <!-- Contact -->
      <div>
        <h4 class="text-white font-semibold mb-4">Contact Us</h4>
        <ul class="space-y-2 text-sm">
          <li>hello@aivibe.com</li>
          <li>+1 (555) 123-4567</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
      &copy; 2026 AI Vibe Coding. All rights reserved.
    </div>
  </div>
</footer>
```

---

## Color Palette Reference

| Role        | Tailwind Class      | Hex       |
|-------------|---------------------|-----------|
| Primary     | `indigo-600`        | `#4f46e5` |
| Primary Dark| `indigo-700`        | `#4338ca` |
| Accent      | `purple-700`        | `#7e22ce` |
| Light BG    | `gray-50`           | `#f9fafb` |
| Dark BG     | `gray-900`          | `#111827` |
| Text        | `gray-700`          | `#374151` |
| Muted Text  | `gray-400`          | `#9ca3af` |
