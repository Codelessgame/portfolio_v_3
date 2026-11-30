import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface AiResourceLink {
  id: string;
  tag: 'CHANNEL' | 'BOOK' | 'VIDEO' | 'COURSE' | 'SITE' | 'LIBRARY';
  title: string;
  author: string;
  description: string;
  url: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}

@Component({
  selector: 'app-ai-links',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './ai-links.html',
  styleUrl: './ai-links.css'
})
export class AiLinks {
  readonly resources: AiResourceLink[] = [
    {
      id: '01',
      tag: 'SITE',
      title: 'Andrej Karpathy',
      author: 'Andrej Karpathy',
      description:
        'Personal site, essays, and the "Neural Networks: Zero to Hero" lecture series on building GPTs and neural nets from scratch.',
      url: 'https://karpathy.ai/',
      secondaryLabel: 'YouTube (@AndrejKarpathy)',
      secondaryUrl: 'https://www.youtube.com/@AndrejKarpathy'
    },
    {
      id: '02',
      tag: 'COURSE',
      title: '3Blue1Brown: Neural Networks Series',
      author: 'Grant Sanderson (@3blue1brown)',
      description:
        'Visual, intuitive deep dive into neural networks, gradient descent, backpropagation, and attention / transformers.',
      url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi',
      secondaryLabel: 'YouTube (@3blue1brown)',
      secondaryUrl: 'https://www.youtube.com/@3blue1brown'
    },
    {
      id: '03',
      tag: 'CHANNEL',
      title: 'bycloud',
      author: '@bycloudAI',
      description:
        'In-depth technical breakdowns of frontier AI papers, model architectures, RL training, and inference scaling.',
      url: 'https://www.youtube.com/@bycloudAI'
    },
    {
      id: '04',
      tag: 'CHANNEL',
      title: 'Welch Labs',
      author: 'Stephen Welch',
      description:
        'Clear, visual deep dives into how neural networks learn, mechanistic interpretability, grokking, and the math behind AI.',
      url: 'https://www.youtube.com/@WelchLabs'
    },
    {
      id: '05',
      tag: 'BOOK',
      title: 'Build a Large Language Model (From Scratch)',
      author: 'Sebastian Raschka',
      description:
        'Step-by-step guide to coding, pretraining, and fine-tuning a GPT-style LLM in Python and PyTorch from the ground up.',
      url: 'https://www.manning.com/books/build-a-large-language-model-from-scratch',
      secondaryLabel: 'GitHub Code',
      secondaryUrl: 'https://github.com/rasbt/LLMs-from-scratch'
    },
    {
      id: '06',
      tag: 'LIBRARY',
      title: 'Manim — Mathematical Animation Engine',
      author: 'Manim Community',
      description:
        'Python library originally created for 3Blue1Brown, used to programmatically build precise mathematical and ML animations.',
      url: 'https://www.manim.community/'
    },
    {
      id: '07',
      tag: 'COURSE',
      title: 'MIT 6.S191: Introduction to Deep Learning',
      author: 'Alexander Amini (MIT)',
      description:
        'MIT’s official open-access deep learning course covering neural networks, CNNs, transformers, generative models, and reinforcement learning.',
      url: 'https://www.youtube.com/playlist?list=PLtBw6njQRU-rwp5__7C0oIVt26ZgjG9NI',
      secondaryLabel: 'Course Site',
      secondaryUrl: 'https://introtodeeplearning.com/'
    }
  ];
}
