const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Resend } = require('resend');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const resend = new Resend('re_99pDwxP9_JypeW4MaCooi7cyT9yxoguwe');

app.get('/', (req, res) => {
  res.json({ message: 'Portfolio Backend API funcionando!' });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Todos os campos são obrigatórios' 
    });
  }

  try {
    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['rodrigo.silva@in-syncs.com'],
      subject: `Contato do Portfolio - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
            Nova mensagem do portfolio
          </h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong style="color: #374151;">Nome:</strong> ${name}</p>
            <p><strong style="color: #374151;">Email:</strong> ${email}</p>
          </div>
          <div style="background: white; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="color: #374151; margin-top: 0;">Mensagem:</h3>
            <p style="line-height: 1.6; color: #4b5563;">${message}</p>
          </div>
          <div style="text-align: center; margin-top: 20px; padding: 10px; background: #f3f4f6; border-radius: 8px;">
            <p style="font-size: 14px; color: #6b7280; margin: 0;">
              Enviado através do portfolio - rodrigosilva.com
            </p>
          </div>
        </div>
      `
    });

    res.json({ 
      success: true, 
      message: 'Mensagem enviada com sucesso!',
      id: data.id
    });
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao enviar mensagem. Tente novamente.' 
    });
  }
});

app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      title: 'InSyncs Platform',
      description: 'Plataforma completa de automação e sincronização de dados desenvolvida para a startup InSyncs, com pipelines inteligentes e processamento em tempo real.',
      image: '/project3.png',
      technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      demoUrl: 'https://insyncs.com',
      githubUrl: 'https://github.com/rod737/insyncs-platform'
    },
    {
      id: 2,
      title: 'Terapia Rogéria Moraes Dutra',
      description: 'Website profissional para consultório de terapia, com sistema de agendamento online, gestão de pacientes e interface responsiva.',
      image: '/project4.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      demoUrl: 'https://terapiarogeria.com.br',
      githubUrl: 'https://github.com/rod737/terapia-rogeria'
    },
    {
      id: 3,
      title: 'Smart Analytics Dashboard',
      description: 'Dashboard inteligente com análise em tempo real, métricas automatizadas e insights preditivos para tomada de decisão empresarial.',
      image: '/project6.png',
      technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL'],
      demoUrl: 'https://demo-analytics-dashboard.com',
      githubUrl: 'https://github.com/rod737/smart-analytics-dashboard'
    }
  ];

  res.json(projects);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});