import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './config/db';
import otpRoutes from './routes/otpRoutes';
import logger from './utils/logger';
import { validateEmail } from './middleware';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.set('trust proxy', true);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#050b0d">
<title>NEXT GENERATION | OTP Service</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;min-height:100vh;padding:24px;
 display:flex;align-items:center;justify-content:center;
 background:radial-gradient(ellipse at top,#10332f 0%,#071012 48%,#030607 100%);
 color:#eafffc;font-family:Arial,sans-serif
}
.container{
 width:100%;max-width:780px;padding:clamp(25px,6vw,55px);
 background:rgba(10,23,24,.94);
 border:1px solid #1c5149;border-radius:24px;
 box-shadow:0 20px 80px #00e5c31c
}
.brand{font-size:13px;font-weight:800;letter-spacing:5px;color:#35e8ce}
.tag{
 display:inline-block;margin-top:35px;padding:9px 14px;
 border:1px solid #28685e;border-radius:30px;
 color:#63f5d8;font-size:11px;letter-spacing:2px
}
h1{font-size:clamp(38px,8vw,65px);line-height:1.05;margin:22px 0 12px}
h1 span{color:#35e8ce}
.description{color:#9dbab5;line-height:1.8;font-size:15px;max-width:530px}
.status{
 display:inline-flex;align-items:center;gap:9px;
 margin:25px 0;padding:11px 16px;border-radius:30px;
 background:#10352c;color:#6af3b5;font-size:13px
}
.dot{width:8px;height:8px;border-radius:50%;background:#39e99c}
h2{font-size:13px;letter-spacing:3px;color:#91aaa5;margin-top:25px}
.endpoint{
 padding:17px;margin-top:12px;background:#071112;
 border:1px solid #21433e;border-radius:12px;
 color:#d8efeb;font-size:14px;overflow-wrap:anywhere
}
.method{color:#39e8c9;font-weight:bold;margin-right:14px}
.note{color:#91aaa5;font-size:13px;line-height:1.7;margin-top:22px}
footer{border-top:1px solid #1c3935;margin-top:35px;padding-top:22px;
 color:#718d87;font-size:12px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
</style>
</head>
<body>
<main class="container">
 <div class="brand">NEXT GENERATION</div>
 <div class="tag">✦ DEVELOPER API SERVICE</div>
 <h1>OTP Service<span>.</span></h1>
 <p class="description">A simple and reliable OTP verification service for your applications. Generate and verify one-time passwords through our API.</p>
 <div class="status"><span class="dot"></span> Server is online</div>
 <h2>AVAILABLE API ENDPOINTS</h2>
 <div class="endpoint"><span class="method">POST</span>/api/otp/generate</div>
 <div class="endpoint"><span class="method">POST</span>/api/otp/verify</div>
 <p class="note">Integrate these endpoints into your application to enable OTP generation and verification. API requests require the appropriate email and request data.</p>
 <footer><span>© NEXT GENERATION</span><span>OTP SERVICE · v1.0</span></footer>
</main>
</body>
</html>`);
});

app.use('/api', validateEmail, otpRoutes);

async function startServer(): Promise<void> {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(\`Server is running on port \${PORT}\`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
  }
}

startServer();
