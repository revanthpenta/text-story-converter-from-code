interface CodePattern {
  pattern: RegExp;
  story: (matches: RegExpMatchArray) => string;
}

const javascriptPatterns: CodePattern[] = [
  {
    pattern: /function\s+(\w+)\s*\([^)]*\)\s*\{([^}]*)\}/g,
    story: (matches) => `📚 **Chapter: The Function Adventure**\n\nOnce upon a time, there was a magical function named "${matches[1]}". This function was like a helpful assistant that could perform specific tasks whenever someone called its name. Inside its curly brace house, it contained special instructions that would spring to life when activated.`
  },
  {
    pattern: /console\.log\s*\(\s*["']([^"']+)["']\s*\)/g,
    story: (matches) => `📢 **The Message Delivery**\n\nSuddenly, our program wanted to share some news with the world! It called upon the console messenger to deliver the message: "${matches[1]}". Like a town crier in the digital realm, console.log announced this message for all developers to see.`
  },
  {
    pattern: /let\s+(\w+)\s*=\s*([^;]+);?/g,
    story: (matches) => `📦 **The Variable Container**\n\nIn our code story, we created a special container called "${matches[1]}". This container was designed to hold valuable information: ${matches[2]}. Like a labeled box in a warehouse, this variable would keep our data safe and easily accessible whenever we needed it.`
  },
  {
    pattern: /for\s*\([^)]+\)\s*\{([^}]*)\}/g,
    story: () => `🔄 **The Repetition Spell**\n\nOur program cast a powerful repetition spell called a "for loop". This magical incantation would repeat the same actions over and over again, like a diligent worker who never gets tired. Each cycle of the loop brought our program closer to completing its mission.`
  }
];

const pythonPatterns: CodePattern[] = [
  {
    pattern: /def\s+(\w+)\s*\([^)]*\):/g,
    story: (matches) => `🐍 **The Python Function Tale**\n\nIn the land of Python, a new function named "${matches[1]}" was born. This function was like a recipe that could be followed step by step to create something amazing. The colon at the end was like opening a door to reveal the function's secret instructions.`
  },
  {
    pattern: /print\s*\(\s*f?["']([^"']+)["']\s*\)/g,
    story: (matches) => `📣 **The Python Herald**\n\nThe Python interpreter summoned its faithful herald, the print function, to proclaim: "${matches[1]}". This message would appear on the screen like magic, bringing our program's thoughts into the visible world.`
  },
  {
    pattern: /for\s+(\w+)\s+in\s+([^:]+):/g,
    story: (matches) => `🎭 **The Iterator's Journey**\n\nBehold! The variable "${matches[1]}" embarked on an epic journey through ${matches[2]}. Like an explorer visiting each location on a map, our iterator would visit each item one by one, ready to perform adventures with each discovery.`
  }
];

const javaPatterns: CodePattern[] = [
  {
    pattern: /public\s+class\s+(\w+)\s*\{/g,
    story: (matches) => `🏛️ **The Class Kingdom**\n\nIn the realm of Java, a magnificent class named "${matches[1]}" was established. This class was like a blueprint for creating objects, containing all the rules and behaviors that its future instances would follow. The public keyword meant this class welcomed visitors from anywhere in the program.`
  },
  {
    pattern: /System\.out\.println\s*\(\s*["']([^"']+)["']\s*\)/g,
    story: (matches) => `📺 **The System Broadcaster**\n\nThe mighty System called upon its trusted output stream to broadcast the message: "${matches[1]}". This message would travel through the digital airways and appear on the console, like a news anchor delivering important information to the audience.`
  }
];

const cppPatterns: CodePattern[] = [
  {
    pattern: /#include\s*<([^>]+)>/g,
    story: (matches) => `📚 **The Library Invitation**\n\nOur C++ program sent out an invitation to the "${matches[1]}" library, asking it to join our coding adventure. This library contained pre-written tools and functions that would help our program accomplish its goals, like borrowing books from a vast digital library.`
  },
  {
    pattern: /std::cout\s*<<\s*["']([^"']+)["']/g,
    story: (matches) => `🌊 **The Output Stream**\n\nThe program channeled its message "${matches[1]}" through the standard output stream (std::cout). Like water flowing through a pipe, this message traveled through the output stream and emerged on the console for all to see.`
  }
];

const getPatterns = (language: string): CodePattern[] => {
  switch (language) {
    case 'javascript':
    case 'typescript':
      return javascriptPatterns;
    case 'python':
      return pythonPatterns;
    case 'java':
      return javaPatterns;
    case 'cpp':
      return cppPatterns;
    default:
      return javascriptPatterns;
  }
};

export const generateStory = (code: string, language: string): string => {
  if (!code.trim()) {
    return '';
  }

  const patterns = getPatterns(language);
  const stories: string[] = [];
  
  // Introduction
  stories.push(`🌟 **Welcome to Your Code Story!**\n\nLet me tell you the tale of what happens when your ${language} code comes to life...`);

  // Find and explain patterns
  let foundPatterns = false;
  for (const { pattern, story } of patterns) {
    const matches = [...code.matchAll(pattern)];
    if (matches.length > 0) {
      foundPatterns = true;
      matches.forEach(match => {
        stories.push(story(match));
      });
    }
  }

  // General code structure analysis
  const lines = code.split('\n').filter(line => line.trim());
  if (lines.length > 0) {
    stories.push(`📝 **The Code Structure**\n\nYour program consists of ${lines.length} meaningful lines of code. Each line is like a sentence in the story of your program, working together to create a complete narrative that the computer can understand and execute.`);
  }

  // Variables and data analysis
  const variablePatterns = /(?:let|const|var|int|String|double|float)\s+(\w+)/g;
  const variableMatches = [...code.matchAll(variablePatterns)];
  if (variableMatches.length > 0) {
    const variables = variableMatches.map(match => match[1]).join(', ');
    stories.push(`💾 **The Data Characters**\n\nYour story features several data characters: ${variables}. These variables are the protagonists of your program, each carrying important information that drives the plot forward.`);
  }

  // Conclusion
  if (foundPatterns || stories.length > 1) {
    stories.push(`✨ **The End of Our Tale**\n\nAnd so, your code tells a complete story of logic, data, and computation. Each element works in harmony to create a program that solves problems and brings your ideas to life in the digital world. Remember, every great programmer started with simple stories like this one!`);
  } else {
    stories.push(`🎭 **A Simple Beginning**\n\nEvery great program starts with simple steps. Your code might seem basic now, but it's the foundation for more complex and exciting programming adventures. Keep writing, keep learning, and your code stories will become more elaborate and powerful!`);
  }

  return stories.join('\n\n');
};