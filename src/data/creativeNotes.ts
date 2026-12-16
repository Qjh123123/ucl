import type { BilingualText } from './portfolioData'

type Note = { contribution: BilingualText; reflection: BilingualText }

export const notes: Record<string, Note> = {
  'naughty-cat': {
    contribution: {
      en: 'I led a team of five and built the wrist menu and second-level interactions for a VR game where you play as a cat.',
      zh: '我带领五人团队制作了一款扮演猫咪的 VR 游戏，负责手腕菜单和第二关的物理交互。',
    },
    reflection: {
      en: 'When I reached for the fish, the task list disappeared. The game assumed I had finished reading as soon as I moved my hand. I changed the menu so one tap opens it and another closes it. Now I can check the instructions while my other hand is busy.',
      zh: '伸手去捞鱼时，任务列表突然消失了。原来的设计把手移开当作读完了。我改成点一下打开，再点一下关闭。这样一只手忙着操作时，另一只手上的提示依然可见。',
    },
  },
  'laundry-daydreamer': {
    contribution: {
      en: 'I fitted the costume and animated the characters and camera in shots 24–27, when a man wakes from a daydream in a laundrette.',
      zh: '我负责角色服装适配和第 24 至 27 镜头的人物及摄影机动画，表现主角在洗衣房从幻想中回到现实的过程。',
    },
    reflection: {
      en: 'I wanted the audience to guess who had just walked in. I showed the shoes first, let the cat turn, then moved the camera up. The pause gave the viewer time to imagine a face. If I edited it again, I would hold on the man’s reaction a little longer to see how that changes the joke.',
      zh: '我想让观众先猜一猜来人是谁。镜头先拍鞋子，等猫转头，再慢慢向上移。中间的停顿给了观众想象的时间。如果重新剪辑，我会让主角的反应多停留一会儿，看看笑点会有什么变化。',
    },
  },
  'chinese-study': {
    contribution: {
      en: 'I modelled the fan ornament, wall lamp and palace lantern in Maya. Six of us built the study together.',
      zh: '我们六人共同完成了这间书房。我用 Maya 制作了扇形装饰、方形壁灯和宫灯。',
    },
    reflection: {
      en: 'I repeated a pattern from the fan across the lamps to make the objects feel at home together. Looking at the finished room, I can tell what style we were aiming for, but I know very little about the person who lives there. Next time I would add a worn brush or a half-written letter.',
      zh: '我把扇形装饰上的纹样用到灯具上，让几件物品看起来像出自同一个房间。看成品时，我能看出书房的风格，却很难想象谁在这里生活。下次我想放一支用旧的毛笔，或一封写了一半的信。',
    },
  },
  'ilmyrna': {
    contribution: {
      en: 'I led our five-person team, planned a girl’s journey across three islands and built the prompts for discovering memories along the way.',
      zh: '我带领五人团队，设计了女孩跨越三座岛屿的任务路线，以及沿途发现记忆水晶的交互提示。',
    },
    reflection: {
      en: 'The player has to find parts to repair a ship, but can walk straight past a memory crystal. I like giving people that choice. It also makes me wonder how much of the girl’s story survives if someone takes the shortest route. I would ask them why they think she left home.',
      zh: '玩家必须找到修船零件，却可以直接走过一块记忆水晶。我喜欢这种选择权，但也好奇，只走最短路线的人能理解多少剧情。我想请他们说说，女孩当初为什么离开家。',
    },
  },
  'ski-party': {
    contribution: {
      en: 'I led a five-person team and built the ramps, steering and items in Race Mode. My teammate Fan Yinjie developed the snow-drawing mode.',
      zh: '我担任五人团队组长，负责竞速模式的跳台、转向和道具。队友 Fan Yinjie 开发了雪地绘画模式。',
    },
    reflection: {
      en: 'In a race, a crooked turn might cost you a place. In our drawing game, the same turn could make other players suspect you received a different word. I spent a lot of time tuning steering for the race. Seeing the second mode made me curious about how people read intention into a simple line.',
      zh: '在比赛里，拐歪一次可能会掉一个名次。在绘画模式里，同样的一笔却可能让别人怀疑你拿到了不同的词。我花了很多时间调竞速手感，看到另一种玩法后，我也开始好奇大家如何从一条线猜测别人的意图。',
    },
  },
  'duneshard': {
    contribution: {
      en: 'I designed a two-player desert adventure in about a week, using Codex to help write scripts. I tested the game with two clients.',
      zh: '我用约一周时间独立设计了双人沙漠冒险原型，用 Codex 辅助编写脚本，并在两个客户端上测试。',
    },
    reflection: {
      en: 'One player could enter a room and lock their partner outside. I asked Codex to change the rule so the door would close only when both players were inside. I ran the game on two screens and sent one player ahead of the other. That was the clearest way to check the fix.',
      zh: '一个人进房间后，门可能把同伴关在外面。我需要把两个人的位置都写进规则里。我明确要求两人都进入才关门，再把两个画面放在一起看，确认两边看到的结果一致。',
    },
  },
  'silent-fang': {
    contribution: {
      en: 'I led the five-person team and brought the player controls, interface and three levels together. I investigated why the display vanished between levels.',
      zh: '我带领五人团队，整合角色操作、界面和三个关卡，并排查切换关卡后界面消失的问题。',
    },
    reflection: {
      en: 'When the display disappeared, it felt as if the game had forgotten my progress. I learnt to check what a player could actually see after loading the next level. I now think about a scene change as a moment in the player’s experience, even when the new scene looks fine on its own.',
      zh: '界面消失时，我会觉得游戏忘记了上一关的进度。后来我开始专门检查玩家进入下一关的第一眼能看到什么。单独看每个场景都正常，两个场景之间的体验却可能断掉。',
    },
  },
}

export const interests = [
  { id: 'naughty-cat', en: 'Player experience', zh: '玩家体验', question: 'Can I read while reaching for an object?', prompt: '伸手拿东西时，还能继续看提示吗？' },
  { id: 'ilmyrna', en: 'Interactive storytelling', zh: '互动叙事', question: 'What if I skip part of the story?', prompt: '如果玩家跳过一段故事，会错过什么？' },
  { id: 'chinese-study', en: 'Culture in digital media', zh: '文化与数字媒体', question: 'What can a room tell us about its owner?', prompt: '从一间书房能看出主人的生活吗？' },
]
