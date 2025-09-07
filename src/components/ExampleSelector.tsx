import React from 'react';
import { Code, Zap } from 'lucide-react';

interface ExampleSelectorProps {
  onSelectExample: (code: string, language: string) => void;
}

const examples = [
  {
    title: 'Hello World',
    language: 'javascript',
    code: `function greetUser(name) {
  console.log("Hello, " + name + "!");
  return "Welcome to programming!";
}

greetUser("Alice");`
  },
  {
    title: 'For Loop',
    language: 'python',
    code: `numbers = [1, 2, 3, 4, 5]
total = 0

for number in numbers:
    total += number
    print(f"Adding {number}, total is now {total}")

print(f"Final sum: {total}")`
  },
  {
    title: 'Class Definition',
    language: 'java',
    code: `public class Dog {
    private String name;
    private int age;
    
    public Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public void bark() {
        System.out.println(name + " says Woof!");
    }
}`
  },
  {
    title: 'Array Operations',
    language: 'cpp',
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers = {10, 20, 30, 40, 50};
    
    for (int i = 0; i < numbers.size(); i++) {
        std::cout << "Element " << i << ": " << numbers[i] << std::endl;
    }
    
    return 0;
}`
  }
];

const ExampleSelector: React.FC<ExampleSelectorProps> = ({ onSelectExample }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Zap size={18} className="text-blue-600" />
        <h3 className="text-sm font-medium text-gray-700">Quick Examples</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onSelectExample(example.code, example.language)}
            className="flex items-center gap-2 p-3 text-left border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-sm group"
          >
            <Code size={16} className="text-gray-400 group-hover:text-blue-600" />
            <div>
              <div className="font-medium text-gray-800 group-hover:text-blue-800">
                {example.title}
              </div>
              <div className="text-xs text-gray-500 capitalize">
                {example.language}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleSelector;