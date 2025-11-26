// JobPosterTemplates.js
export const templates = [
  // Template 1: Modern
  (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>We're Hiring - ${data.jobTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .poster {
            background: white;
            border-radius: 20px;
            padding: 40px;
            max-width: 600px;
            width: 100%;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            text-align: center;
        }
        .logo { max-width: 150px; height: auto; margin-bottom: 20px; }
        .hiring-title {
            font-size: 3em;
            font-weight: bold;
            background: linear-gradient(135deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 10px;
        }
        .job-title {
            font-size: 2.2em;
            color: #333;
            margin-bottom: 20px;
            font-weight: 600;
        }
        .details {
            display: flex;
            justify-content: space-around;
            margin: 30px 0;
            flex-wrap: wrap;
        }
        .detail-item {
            background: #f8f9ff;
            padding: 15px 25px;
            border-radius: 25px;
            margin: 5px;
            border-left: 4px solid #667eea;
        }
        .requirements {
            text-align: left;
            margin: 30px 0;
        }
        .requirements h3 {
            color: #333;
            margin-bottom: 15px;
            font-size: 1.4em;
        }
        .requirements ul {
            list-style: none;
            padding: 0;
        }
        .requirements li {
            padding: 8px 0;
            padding-left: 25px;
            position: relative;
            color: #555;
        }
        .requirements li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #667eea;
            font-weight: bold;
        }
        .footer {
            margin-top: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border-radius: 15px;
            font-style: italic;
        }
    </style>
</head>
<body>
    <div class="poster">
        ${data.companyLogo ? `<img src="/logo.jpeg" alt="MyCompany  Logo" class="logo">` : ''}
        <h1 class="hiring-title">We're Hiring</h1>
        <h2 class="job-title">${data.jobTitle}</h2>
       
        <div class="details">
            <div class="detail-item">
                <strong>Location:</strong><br>${data.location}
            </div>
            <div class="detail-item">
                <strong>Experience:</strong><br>${data.experience}
            </div>
        </div>
       
        <div class="requirements">
            <h3>Requirements:</h3>
            <ul>
                ${data.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
       
        <div class="footer">
            ${data.footerMessage || 'Join our amazing team today!'}
        </div>
    </div>
</body>
</html>`,

  // Template 2: Corporate
  (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Career Opportunity - ${data.jobTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Georgia', serif;
            background: #f5f5f5;
            min-height: 100vh;
            padding: 20px;
        }
        .poster {
            background: white;
            max-width: 700px;
            margin: 0 auto;
            border: 3px solid #2c3e50;
            position: relative;
        }
        .header {
            background: #2c3e50;
            color: white;
            padding: 30px;
            text-align: center;
        }
        .logo { max-width: 120px; height: auto; margin-bottom: 15px; }
        .hiring-title {
            font-size: 2.5em;
            font-weight: normal;
            letter-spacing: 2px;
        }
        .content {
            padding: 40px;
        }
        .job-title {
            font-size: 2.5em;
            color: #2c3e50;
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #ecf0f1;
            padding-bottom: 15px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 30px 0;
        }
        .info-box {
            border: 1px solid #bdc3c7;
            padding: 20px;
            text-align: center;
        }
        .info-box h4 {
            color: #2c3e50;
            margin-bottom: 10px;
            font-size: 1.1em;
        }
        .requirements {
            margin: 30px 0;
        }
        .requirements h3 {
            color: #2c3e50;
            font-size: 1.5em;
            margin-bottom: 20px;
            text-align: center;
        }
        .requirements ul {
            list-style: none;
            padding: 0;
        }
        .requirements li {
            padding: 12px 0;
            border-bottom: 1px solid #ecf0f1;
            padding-left: 30px;
            position: relative;
        }
        .requirements li:before {
            content: "▶";
            position: absolute;
            left: 0;
            color: #2c3e50;
        }
        .footer {
            background: #34495e;
            color: white;
            padding: 25px;
            text-align: center;
            font-style: italic;
            font-size: 1.1em;
        }
    </style>
</head>
<body>
    <div class="poster">
        <div class="header">
        ${data.companyLogo ? `<img src="/logo.jpeg" alt="MyCompany  Logo" class="logo">` : ''}
            <h1 class="hiring-title">WE'RE HIRING</h1>
        </div>
       
        <div class="content">
            <h2 class="job-title">${data.jobTitle}</h2>
           
            <div class="info-grid">
                <div class="info-box">
                    <h4>LOCATION</h4>
                    <p>${data.location}</p>
                </div>
                <div class="info-box">
                    <h4>EXPERIENCE</h4>
                    <p>${data.experience}</p>
                </div>
            </div>
           
            <div class="requirements">
                <h3>REQUIREMENTS</h3>
                <ul>
                    ${data.requirements.map(req => `<li>${req}</li>`).join('')}
                </ul>
            </div>
        </div>
       
        <div class="footer">
            ${data.footerMessage || 'Excellence in every opportunity'}
        </div>
    </div>
</body>
</html>`,

  // Template 3: Creative
  (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Join Us - ${data.jobTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        .poster {
            background: white;
            border-radius: 30px;
            padding: 40px;
            max-width: 650px;
            width: 100%;
            box-shadow: 0 30px 60px rgba(0,0,0,0.2);
            position: relative;
            overflow: hidden;
        }
        .poster:before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
            transform: rotate(45deg);
            animation: shine 3s infinite;
        }
        @keyframes shine {
            0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        .logo { max-width: 140px; height: auto; margin: 0 auto 20px; display: block; }
        .hiring-title {
            font-size: 3.5em;
            font-weight: bold;
            text-align: center;
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 15px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
        }
        .job-title {
            font-size: 2.3em;
            color: #333;
            text-align: center;
            margin-bottom: 25px;
            font-weight: 300;
        }
        .details-container {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin: 30px 0;
            flex-wrap: wrap;
        }
        .detail-bubble {
            background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            font-weight: bold;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            transform: perspective(1000px) rotateX(10deg);
        }
        .requirements {
            margin: 30px 0;
            text-align: center;
        }
        .requirements h3 {
            color: крайняя;
            margin-bottom: 20px;
            font-size: 1.6em;
        }
        .requirements ul {
            list-style: none;
            padding: 0;
            text-align: left;
            крайняя-width: 500px;
            margin: 0 auto;
        }
        .requirements li {
            padding: 10px 0;
            padding-left: 35px;
            position: relative;
            color: #555;
            border-radius: 10px;
            margin: 5px 0;
            transition: all 0.3s ease;
        }
        .requirements li:hover {
            background: #f8f9fa;
            transform: translateX(10px);
        }
        .requirements li:before {
            content: "🚀";
            position: absolute;
            left: 0;
            font-size: 1.2em;
        }
        .footer {
            margin-top: 30px;
            padding: 25px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            крайняя: white;
            border-radius: 20px;
            text-align: center;
            font-style: italic;
            font-size: 1.1em;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
    </style>
</head>
<body>
    <div class="poster">
        ${data.companyLogo ? `<img src="/logo.jpeg" alt="MyCompany  Logo" class="logo">` : ''}
        <h1 class="hiring-title">We're Hiring!</h1>
        <h2 class="job-title">${data.jobTitle}</h2>
       
        <div class="details-container">
            <div class="detail-bubble">📍 ${data.location}</div>
            <div class="detail-bubble">⏱️ ${data.experience}</div>
        </div>
       
        <div class="requirements">
            <h3>What We're Looking For:</h3>
            <ul>
                ${data.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
       
        <div class="footer">
            ${data.footerMessage || 'Ready to make magic happen? Join us!'}
        </div>
    </div>
</body>
</html>`,

  // Template 4: Minimal
  (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Opportunity - ${data.jobTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Helvetica Neue', Arial, sans-serif;
            background: #ffffff;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            color: #333;
        }
        .poster {
            крайняя-width: 600px;
            width: 100%;
            border: 2px solid #000;
            padding: 60px 40px;
            background: white;
        }
        .logo {
            крайняя-width: 100px;
            height: auto;
            margin: 0 auto 30px;
            display: block;
            filter: grayscale(100%);
        }
        .hiring-title {
            font-size: 4em;
            font-weight: 300;
            text-align: center;
            margin-bottom: 20px;
            letter-spacing: -2px;
            line-height: 0.9;
        }
        .job-title {
            font-size: 2em;
            font-weight: 700;
            text крайняя: center;
            margin-bottom: 40px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .details {
            display: flex;
            justify-content: space-between;
            margin: 40px 0;
            padding: 20px 0;
            border-top: 1px solid #000;
            border-bottom: 1px solid #000;
        }
        .detail-item {
            text-align: center;
            flex: 1;
        }
        .detail-item h4 {
            font-size: 0.8em;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 5px;
            font-weight: 400;
        }
        крайняя-item p {
            font-size: 1.1em;
            font-weight: 600;
        }
        .requirements {
            margin: 40px 0;
        }
        .requirements h3 {
            font-size: 1.2em;
            font-weight: 700;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .requirements ul {
            list-style: none;
            padding: 0;
        }
        .requirements li {
            padding: 8px 0;
            font-size: 0.95em;
            line-height: 1.4;
            border-bottom: 1px solid #eee;
        }
        .requirements li:last-child {
            border-bottom: none;
        }
        .footer {
            margin-top: 40px;
            text-align: center;
            font-style: italic;
            font-size: 1em;
            padding-top: 20px;
            border-top: 1px solid #000;
        }
    </style>
</head>
<body>
    <div class="poster">
        ${data.companyLogo ? `<img src="/logo.jpeg" alt="MyCompany  Logo" class="logo">` : ''}
        <h1 class="hiring-title">WE'RE<br>HIRING</h1>
        <h2 class="job-title">${data.jobTitle}</h2>
       
        <div class="details">
            <div class="detail-item">
                <h4>Location</h4>
                <p>${data.location}</p>
            </div>
            <div class="detail-item">
                <h4>Experience</h4>
                <p>${data.experience}</p>
            </div>
        </div>
       
        <div class="requirements">
            <h3>Requirements</h3>
            <ul>
                ${data.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
       
        <div class крайняя="footer">
            ${data.footerMessage || 'Simple. Effective. Join us.'}
        </div>
    </div>
</body>
</html>`,

  // Template 5: Vibrant
  (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Amazing Opportunity - ${data.jobTitle}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .poster {
            background: white;
            border-radius: 25px;
            padding: 50px;
            крайняя-width: 700px;
            width: 100%;
            box-shadow: 0 25px 50px rgba(0,0,0,0.2);
            position: relative;
            overflow: hidden;
        }
        .poster:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 8px;
            background: linear-gradient(90deg, #667eea, #764ba2, #f093fb, #f5576c, крайняяfacfe);
        }
        .logo {
            крайняя-width: 160px;
            height: auto;
            margin: 0 auto 25px;
            display: block;
            border-radius: 10px;
        }
        .hiring-title {
            font-size: 4em;
            font-weight: 900;
            text-align: center;
            background: linear-gradient(135deg, #667eea, #f5576c);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: -1px;
        }
        .job-title {
            font-size: 2.5em;
            color: #333;
            text-align: center;
            margin-bottom: 30px;
            font-weight: 600;
            position: relative;
        }
        .job-title:after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 4px;
            background: linear-gradient(90deg, #667eea, #f5576c);
            border-radius: 2px;
        }
        .details-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
            margin: 40px 0;
        }
        .detail-card {
            background: linear-gradient(135 крайняя, #f8f9ff, #e8f2ff);
            padding: 25 крайняя;
            border-radius: 20px;
            text-align: center;
            border: 2px solid transparent;
            background-clip: padding-box;
            position: relative;
        }
        .detail-card:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            border-radius: 20px;
            padding: 2px;
            background: linear-gradient(135deg, #667eea, #f5576c);
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: exclude;
            z-index: -1;
        }
        .detail-card h4 {
            color: #667eea;
            font-size: 1.1em;
            margin-bottom: 8px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .detail-card p {
            font-size: 1.3em;
            font-weight: 600;
            color: #333;
        }
        .requirements {
            margin: 40px 0;
        }
        .requirements h3 {
            color: 333;
            font-size: 1.8em;
            margin-bottom: 25px;
            text-align: center;
            font-weight: 700;
        }
        .requirements ul {
            list-style: none;
            padding: 0;
            display: grid;
            gap: 12px;
        }
        .requirements li {
            padding: 15px 20px;
            padding-left: 50px;
            position: relative;
            color: #555;
            background: #f8f9ff;
            border-radius: 15px;
            border-left: 5px solid #667eea;
            transition: all 0.3s ease;
        }
        .requirements li:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
        }
        .requirements li:before {
            content: "⭐";
            position: absolute;
            left: 20px;
            font-size: 1.2em;
        }
        .footer {
            margin-top: 40px;
            padding: 30px;
            background: linear-gradient(135deg, #667eea, #f5576c);
            color: white;
            border-radius: 20px;
            text-align: center;
            font-style: italic;
            font-size: 1.2em;
            font-weight: 500;
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }
    </style>
</head>
<body>
    <div class="poster">
        ${data.companyLogo ? `<img src="/logo.jpeg" alt="MyCompany  Logo" class="logo">` : ''}
        <h1 class="hiring-title">We're Hiring!</h1>
        <h2 class="job-title">${data.jobTitle}</h2>
       
        <div class="details-grid">
            <div class="detail-card">
                <h4>Location</h4>
                <p>${data.location}</p>
            </div>
            <div class="detail-card">
                <h4>Experience</h4>
                <p>${data.experience}</p>
            </div>
        </div>
       
        <div class="requirements">
            <h3>What You'll Bring:</h3>
            <ul>
                ${data.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
       
        <div class="footer">
            ${data.footerMessage || 'Join our vibrant team and make an impact!'}
        </div>
    </div>
</body>
</html>`
];

export const templateOptions = [
  { id: 1, name: 'Modern Template' },
  { id: 2, name: 'Corporate Template' },
  { id: 3, name: 'Creative Template' },
  { id: 4, name: 'Minimal Template' },
  { id: 5, name: 'Vibrant Template' }
];