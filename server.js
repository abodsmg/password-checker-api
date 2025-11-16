const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// كلمة المرور الصحيحة — غيّرها إلى ما تريده!
const CORRECT_PASSWORD = 'mySecret123';

// نقطة النهاية (Endpoint) للتحقق
app.get('/check', (req, res) => {
    const password = req.query.password;
    
    if (password === CORRECT_PASSWORD) {
        res.send('true');
    } else {
        res.send('false');
    }
});

app.listen(PORT, () => {
    console.log(`✅ السيرفر يعمل على المنفذ ${PORT}`);
});