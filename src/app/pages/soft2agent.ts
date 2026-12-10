import { Component } from '@angular/core';
import { github } from '../links';
import { Mark } from '../mark';

@Component({
  selector: 'app-soft2agent',
  imports: [Mark],
  templateUrl: './soft2agent.html',
  styleUrl: './soft2agent.css',
})
export class Soft2Agent {
  protected readonly github = github;

  protected readonly features = [
    { title: 'Teach in conversation', text: 'A built-in skill for writing skills: describe what you need, and the agent drafts, tests and refines it with you.' },
    { title: 'Two roles, one agent', text: 'Builders shape skills; everyone else gets a focused assistant with only the skills and tools their role allows.' },
    { title: 'Enterprise foundations', text: 'Signed sign-in tokens, a private workspace for every conversation, and history that picks up where you left off.' },
    { title: 'Your model, your choice', text: 'Runs on Anthropic or OpenAI models. Switching is one setting, not a rewrite.' },
    { title: 'Wherever your team works', text: 'A web app for builders and users, a streaming REST API for your systems, and a full command line.' },
    { title: 'Made for verticals', text: 'The same foundation powers our industry products, starting with legal and accounting.' },
  ];
}
