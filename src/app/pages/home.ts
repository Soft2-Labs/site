import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { unklog } from '../links';
import { LogoStory } from '../logo-story';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LogoStory],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly unklog = unklog;

  protected readonly beliefs = [
    {
      title: 'Expertise, not code',
      text: 'The people who know the work should shape the agent. They teach it new skills in conversation, not in config files.',
    },
    {
      title: 'Build once, specialise many times',
      text: 'One shared agent foundation powers every product we ship, so each new industry starts from something proven.',
    },
    {
      title: 'Control by design',
      text: 'Roles decide who teaches the agent and who uses it. Every session is private, every request authenticated.',
    },
    {
      title: 'People and agents, side by side',
      text: 'Agents take on the repetitive work so people keep the judgement. Our mark says it: one person next to one agent.',
    },
  ];
}
