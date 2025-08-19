# SesNews (Final API Version)

এই প্রজেক্টে নিউজ ডেটা সরাসরি Google Apps Script Web App API থেকে লাইভ লোড হয়।

## সেটআপ ধাপ

1. Google Form → Google Sheet → Apps Script এ `doGet()` কোড বসান।
2. Apps Script → Deploy → Web App → Anyone (public) করুন।
3. প্রাপ্ত URL `app.js` ফাইলে `API_URL` এ বসান। (এখানে ইতিমধ্যেই বসানো আছে)
4. GitHub Pages এ সাইট আপলোড করুন।

এখন নতুন ফর্ম সাবমিশন হলে নিউজ স্বয়ংক্রিয়ভাবে ওয়েবসাইটে আপডেট হবে। 🎉
