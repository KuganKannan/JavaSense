
/* ════════════════════════════════════════════════════════════
   PLACEHOLDER DATA (one module per track)
══════════════════════════════════════════════════════════════ */
const COURSES = {
  beginner: {
    id: 'beginner',
    name: 'Beginner Java',
    icon: '🌱',
    tagBar: 'green',
    tag: 'Beginner',
    tagClass: 'tag-beginner',
    fillClass: 'green',
    desc: 'Start from zero. Learn variables, loops, methods, and the building blocks of Java.',
    modules: 8,
    lessons: 24,
    hours: 12,
    modules_data: [
      {
        id: 'b-m1',
        title: 'Getting Started with Java',
        lessons: [
          { id: 'b-l1', title: 'What is Java?',            xp: 15 },
          { id: 'b-l2', title: 'Your First Program',       xp: 15 },
          { id: 'b-l3', title: 'Variables & Data Types',   xp: 15 },
          { id: 'b-l4', title: 'Printing Output',          xp: 15 },
        ],
        hasQuiz: true,
      },
      {
        id:'b-m2', title:'Operators', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m2-l1', title:'Arithmetic Operators',  xp:15},
          {id:'b-m2-l2', title:'Comparison Operators',  xp:15},
          {id:'b-m2-l3', title:'Logical Operators',     xp:15},
          {id:'b-m2-l4', title:'Assignment Operators',  xp:15},
        ],
      },
      {
        id:'b-m3', title:'Control Flow', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m3-l1', title:'if / else Statements', xp:15},
          {id:'b-m3-l2', title:'else if Chains',        xp:15},
          {id:'b-m3-l3', title:'switch Statements',     xp:15},
          {id:'b-m3-l4', title:'Ternary Operator',      xp:15},
        ],
      },
      {
        id:'b-m4', title:'Loops', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m4-l1', title:'for Loop',          xp:15},
          {id:'b-m4-l2', title:'while Loop',         xp:15},
          {id:'b-m4-l3', title:'do-while Loop',      xp:15},
          {id:'b-m4-l4', title:'break and continue', xp:15},
        ],
      },
      {
        id:'b-m5', title:'Methods', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m5-l1', title:'Defining Methods',       xp:15},
          {id:'b-m5-l2', title:'Parameters & Arguments', xp:15},
          {id:'b-m5-l3', title:'Return Values',          xp:15},
          {id:'b-m5-l4', title:'Method Overloading',     xp:15},
        ],
      },
      {
        id:'b-m6', title:'Arrays', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m6-l1', title:'Creating Arrays',          xp:15},
          {id:'b-m6-l2', title:'Accessing Elements',       xp:15},
          {id:'b-m6-l3', title:'Iterating Arrays',         xp:15},
          {id:'b-m6-l4', title:'Multi-dimensional Arrays', xp:15},
        ],
      },
      {
        id:'b-m7', title:'User Input (Scanner)', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m7-l1', title:'Importing Scanner',  xp:15},
          {id:'b-m7-l2', title:'Reading Strings',    xp:15},
          {id:'b-m7-l3', title:'Reading Numbers',    xp:15},
          {id:'b-m7-l4', title:'Input Validation',   xp:15},
        ],
      },
      {
        id:'b-m8', title:'Basic OOP', hasQuiz:true, locked:true,
        lessons:[
          {id:'b-m8-l1', title:'Classes & Objects',              xp:15},
          {id:'b-m8-l2', title:'Constructors',                   xp:15},
          {id:'b-m8-l3', title:'Instance Variables & Methods',   xp:15},
          {id:'b-m8-l4', title:'The this Keyword',               xp:15},
        ],
      },
    ],
    cheatsheet: [
      { label: 'Declare int',    code: 'int x = 42;' },
      { label: 'Declare String', code: 'String s = "hello";' },
      { label: 'Print line',     code: 'System.out.println(x);' },
      { label: 'If / else',      code: 'if (x > 0) { } else { }' },
      { label: 'For loop',       code: 'for (int i=0; i<n; i++) {}' },
      { label: 'While loop',     code: 'while (cond) { }' },
    ],
  },
  intermediate: {
    id: 'intermediate',
    name: 'Intermediate Java',
    icon: '⚡',
    tagBar: 'blue',
    tag: 'Intermediate',
    tagClass: 'tag-intermediate',
    fillClass: 'blue',
    desc: 'Inheritance, interfaces, collections, exception handling, generics, and more.',
    modules: 8,
    lessons: 24,
    hours: 18,
    modules_data: [
      { id:'i-m1', title:'Inheritance & Polymorphism', hasQuiz:true, lessons:[
          {id:'i-l1',    title:'Extending Classes',          xp:20},
          {id:'i-l2',    title:'Method Overriding',          xp:20},
          {id:'i-l3',    title:'Polymorphism in Practice',   xp:20},
          {id:'i-m1-l4', title:'The super Keyword',          xp:20},
      ]},
      { id:'i-m2', title:'Interfaces & Abstract Classes', hasQuiz:true, locked:true, lessons:[
          {id:'i-m2-l1', title:'Abstract Classes',                xp:20},
          {id:'i-m2-l2', title:'Interfaces',                      xp:20},
          {id:'i-m2-l3', title:'Implementing Multiple Interfaces', xp:20},
          {id:'i-m2-l4', title:'Interface vs Abstract Class',     xp:20},
      ]},
      { id:'i-m3', title:'Exception Handling', hasQuiz:true, locked:true, lessons:[
          {id:'i-m3-l1', title:'try / catch / finally',   xp:20},
          {id:'i-m3-l2', title:'Exception Types',         xp:20},
          {id:'i-m3-l3', title:'Throwing Exceptions',     xp:20},
          {id:'i-m3-l4', title:'Custom Exceptions',       xp:20},
      ]},
      { id:'i-m4', title:'Collections (ArrayList, HashMap)', hasQuiz:true, locked:true, lessons:[
          {id:'i-m4-l1', title:'ArrayList Basics',       xp:20},
          {id:'i-m4-l2', title:'HashMap Basics',         xp:20},
          {id:'i-m4-l3', title:'Iterating Collections',  xp:20},
          {id:'i-m4-l4', title:'HashSet & LinkedList',   xp:20},
      ]},
      { id:'i-m5', title:'Generics', hasQuiz:true, locked:true, lessons:[
          {id:'i-m5-l1', title:'Generic Classes',          xp:20},
          {id:'i-m5-l2', title:'Generic Methods',          xp:20},
          {id:'i-m5-l3', title:'Bounded Type Parameters',  xp:20},
          {id:'i-m5-l4', title:'Wildcards',                xp:20},
      ]},
      { id:'i-m6', title:'File I/O', hasQuiz:true, locked:true, lessons:[
          {id:'i-m6-l1', title:'Reading Files with Scanner',      xp:20},
          {id:'i-m6-l2', title:'Writing Files with PrintWriter',  xp:20},
          {id:'i-m6-l3', title:'The File Class',                  xp:20},
          {id:'i-m6-l4', title:'BufferedReader & BufferedWriter', xp:20},
      ]},
      { id:'i-m7', title:'Enums', hasQuiz:true, locked:true, lessons:[
          {id:'i-m7-l1', title:'Basic Enums',           xp:20},
          {id:'i-m7-l2', title:'Enum Methods & Fields', xp:20},
          {id:'i-m7-l3', title:'Enums in switch',       xp:20},
          {id:'i-m7-l4', title:'Ordinal & Values',      xp:20},
      ]},
      { id:'i-m8', title:'Recursion', hasQuiz:true, locked:true, lessons:[
          {id:'i-m8-l1', title:'Recursive Thinking',       xp:20},
          {id:'i-m8-l2', title:'Factorial & Fibonacci',    xp:20},
          {id:'i-m8-l3', title:'Recursive Array Problems', xp:20},
          {id:'i-m8-l4', title:'Avoiding Stack Overflow',  xp:20},
      ]},
    ],
    cheatsheet: [
      { label: 'Extend class',   code: 'class Dog extends Animal {}' },
      { label: 'Implement iface',code: 'class Cat implements Pet {}' },
      { label: 'Try-catch',      code: 'try { } catch (Exception e) {}' },
      { label: 'ArrayList add',  code: 'list.add("item");' },
      { label: 'HashMap put',    code: 'map.put("key", value);' },
      { label: 'Generic method', code: '<T> T method(T arg) {}' },
    ],
  },
  professional: {
    id: 'professional',
    name: 'Professional Java',
    icon: '🏆',
    tagBar: 'gold',
    tag: 'Professional',
    tagClass: 'tag-professional',
    fillClass: '',
    desc: 'Design patterns, concurrency, streams, JVM internals, unit testing, REST APIs.',
    modules: 8,
    lessons: 24,
    hours: 24,
    modules_data: [
      { id:'p-m1', title:'Design Patterns', hasQuiz:true, lessons:[
          {id:'p-l1',    title:'Singleton Pattern', xp:25},
          {id:'p-l2',    title:'Factory Pattern',   xp:25},
          {id:'p-l3',    title:'Observer Pattern',  xp:25},
          {id:'p-m1-l4', title:'Builder Pattern',   xp:25},
      ]},
      { id:'p-m2', title:'Multithreading & Concurrency', hasQuiz:true, locked:true, lessons:[
          {id:'p-m2-l1', title:'Creating Threads',     xp:25},
          {id:'p-m2-l2', title:'Runnable & Callable',  xp:25},
          {id:'p-m2-l3', title:'synchronized Keyword', xp:25},
          {id:'p-m2-l4', title:'ExecutorService',      xp:25},
      ]},
      { id:'p-m3', title:'Streams & Lambdas', hasQuiz:true, locked:true, lessons:[
          {id:'p-m3-l1', title:'Lambda Expressions',    xp:25},
          {id:'p-m3-l2', title:'Stream API Basics',     xp:25},
          {id:'p-m3-l3', title:'filter, map & reduce',  xp:25},
          {id:'p-m3-l4', title:'Collectors',            xp:25},
      ]},
      { id:'p-m4', title:'Optional & Functional Interfaces', hasQuiz:true, locked:true, lessons:[
          {id:'p-m4-l1', title:'Optional Class',          xp:25},
          {id:'p-m4-l2', title:'Functional Interfaces',   xp:25},
          {id:'p-m4-l3', title:'Predicate & Function',    xp:25},
          {id:'p-m4-l4', title:'Method References',       xp:25},
      ]},
      { id:'p-m5', title:'SOLID Principles', hasQuiz:true, locked:true, lessons:[
          {id:'p-m5-l1', title:'Single Responsibility',      xp:25},
          {id:'p-m5-l2', title:'Open/Closed Principle',      xp:25},
          {id:'p-m5-l3', title:'Liskov Substitution',        xp:25},
          {id:'p-m5-l4', title:'Interface Segregation & DI', xp:25},
      ]},
      { id:'p-m6', title:'JVM Internals & Memory Model', hasQuiz:true, locked:true, lessons:[
          {id:'p-m6-l1', title:'JVM Architecture',  xp:25},
          {id:'p-m6-l2', title:'Stack vs Heap',     xp:25},
          {id:'p-m6-l3', title:'Garbage Collection',xp:25},
          {id:'p-m6-l4', title:'Java Memory Model', xp:25},
      ]},
      { id:'p-m7', title:'Unit Testing with JUnit', hasQuiz:true, locked:true, lessons:[
          {id:'p-m7-l1', title:'JUnit 5 Basics',             xp:25},
          {id:'p-m7-l2', title:'Assertions',                 xp:25},
          {id:'p-m7-l3', title:'Test Lifecycle Annotations', xp:25},
          {id:'p-m7-l4', title:'Mocking with Mockito',       xp:25},
      ]},
      { id:'p-m8', title:'REST API Concepts in Java', hasQuiz:true, locked:true, lessons:[
          {id:'p-m8-l1', title:'HTTP & REST Basics',   xp:25},
          {id:'p-m8-l2', title:'Spring Boot Setup',    xp:25},
          {id:'p-m8-l3', title:'GET & POST Endpoints', xp:25},
          {id:'p-m8-l4', title:'Request & Response',   xp:25},
      ]},
    ],
    cheatsheet: [
      { label: 'Singleton',       code: 'private static Singleton inst;\nstatic Singleton get() {\n  if (inst==null) inst=new Singleton();\n  return inst;\n}' },
      { label: 'Lambda',          code: 'Runnable r = () -> System.out.println("hi");' },
      { label: 'Stream filter',   code: 'list.stream().filter(x -> x > 0).toList();' },
      { label: 'Optional',        code: 'Optional.ofNullable(val).orElse("default");' },
      { label: '@Test (JUnit5)',   code: '@Test void myTest() { assertEquals(1, 1); }' },
      { label: 'Thread',          code: 'new Thread(() -> {}).start();' },
    ],
  },
};

/* ════════════════════════════════════════════════════════════
   JAVA LOGO  (inline SVG helper)
══════════════════════════════════════════════════════════════ */
function javaLogo(size) {
  const w = Math.round(size * 0.85), h = size;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 76" width="${w}" height="${h}" style="flex-shrink:0;display:block">
    <path d="M20 22 Q18 16 20 10 Q22 16 20 22" fill="none" stroke="#5599ee" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M32 20 Q30 14 32 8 Q34 14 32 20" fill="none" stroke="#5599ee" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M44 22 Q42 16 44 10 Q46 16 44 22" fill="none" stroke="#5599ee" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M12 28 L52 28 L46 58 L18 58 Z" fill="#e87015"/>
    <path d="M52 34 Q64 34 64 43 Q64 52 52 52" fill="none" stroke="#e87015" stroke-width="5.5" stroke-linecap="round"/>
    <ellipse cx="32" cy="62" rx="19" ry="4" fill="#c05e0c"/>
    <path d="M17 32 L21 54" stroke="rgba(255,255,255,.22)" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

/* ════════════════════════════════════════════════════════════
   QUIZ DATA  (one question per lesson — 32 total)
══════════════════════════════════════════════════════════════ */
const LESSON_QUIZ_DATA = {
  /* Module 1 */
  'b-l1': {q:'What does WORA stand for in Java?',opts:['Write Once, Read Always','Write Once, Run Anywhere','Write Once, Reuse Anywhere','Work Once, Run Anywhere'],correct:1,explain:'WORA means Java bytecode compiled once runs on any platform that has a JVM installed.'},
  'b-l2': {q:"What is the name of Java's program entry point method?",opts:['start','begin','run','main'],correct:3,explain:'Every Java application begins at: public static void main(String[] args)'},
  'b-l3': {q:'Which primitive type stores true or false?',opts:['bit','flag','bool','boolean'],correct:3,explain:'boolean is Java\'s primitive type for true/false values.'},
  'b-l4': {q:'Which method prints text then moves to a new line?',opts:['System.out.print()','System.out.printf()','System.out.println()','System.out.write()'],correct:2,explain:'println() appends a newline after the output; print() does not.'},
  /* Module 2 */
  'b-m2-l1':{q:'What does 7 % 3 evaluate to?',opts:['2','1','0','3'],correct:1,explain:'% is the modulo operator — it returns the remainder. 7 ÷ 3 = 2 with remainder 1.'},
  'b-m2-l2':{q:'To compare String contents in Java you should use ___.',opts:['==','equals()','compare()','==='],correct:1,explain:'== compares object references. Use .equals() to compare String content.'},
  'b-m2-l3':{q:'What does && return if the LEFT side is false?',opts:['true','It throws an error','false, without evaluating the right side','false, after evaluating both sides'],correct:2,explain:'Short-circuit evaluation: if the left side of && is false, Java skips the right side entirely.'},
  'b-m2-l4':{q:'After int n = 10; n += 5; what is n?',opts:['10','5','50','15'],correct:3,explain:'n += 5 is shorthand for n = n + 5, so 10 + 5 = 15.'},
  /* Module 3 */
  'b-m3-l1':{q:'Which block runs when the if condition is false and there is no else if?',opts:['The if block runs anyway','The else block','The program crashes','Nothing runs'],correct:1,explain:'The else block executes when the if condition evaluates to false.'},
  'b-m3-l2':{q:'In an else if chain, Java executes ___.',opts:['All matching blocks','Only the last matching block','The first matching block, then skips the rest','All blocks always'],correct:2,explain:'Java evaluates conditions top-to-bottom and runs only the FIRST matching block, skipping the rest.'},
  'b-m3-l3':{q:'What keyword prevents fall-through in a switch statement?',opts:['stop','exit','return','break'],correct:3,explain:'break exits the switch after the matching case executes. Without it, execution falls into the next case.'},
  'b-m3-l4':{q:'What is the correct ternary operator syntax?',opts:['condition : trueVal ? falseVal','if(cond) trueVal else falseVal','condition ? trueVal : falseVal','condition ?? trueVal : falseVal'],correct:2,explain:'The ternary operator: condition ? valueIfTrue : valueIfFalse — a compact one-line if/else.'},
  /* Module 4 */
  'b-m4-l1':{q:'How many times does this run: for(int i=0; i<5; i++)?',opts:['4','6','5','Infinite'],correct:2,explain:'i starts at 0 and runs while i < 5, so it executes for i = 0,1,2,3,4 — exactly 5 times.'},
  'b-m4-l2':{q:'What causes an infinite while loop?',opts:['Using > instead of <','The loop body running too long','The condition never becomes false','Having no break statement'],correct:2,explain:'A while loop runs as long as its condition is true. If nothing makes it false, the loop runs forever.'},
  'b-m4-l3':{q:'How many times does a do-while body execute if the condition starts false?',opts:['0','1','2','Depends on the value'],correct:1,explain:'The do-while checks its condition AFTER the body runs, so the body always executes at least once.'},
  'b-m4-l4':{q:'What does continue do in a loop?',opts:['Exits the loop entirely','Exits the program','Skips the rest of the current iteration','Jumps to the next loop'],correct:2,explain:'continue skips the remaining statements in the current iteration and jumps to the next loop cycle.'},
  /* Module 5 */
  'b-m5-l1':{q:'Methods in the same class as main must be ___ to be called from main.',opts:['public','final','private','static'],correct:3,explain:'main is a static method. It can only directly call other static methods without creating an object.'},
  'b-m5-l2':{q:'How does Java pass primitive arguments to methods?',opts:['By reference','By pointer','By name','By value (a copy)'],correct:3,explain:'Java copies the primitive\'s value. Changes to the parameter inside the method don\'t affect the original variable.'},
  'b-m5-l3':{q:'What return type means "this method returns nothing"?',opts:['null','none','empty','void'],correct:3,explain:'void is the return type for methods that perform an action but don\'t produce a value for the caller.'},
  'b-m5-l4':{q:'Method overloading requires methods to differ in their ___.',opts:['Return type only','Access modifier','Variable names','Parameter lists'],correct:3,explain:'Overloading is determined by parameter lists (type, count, or order). Return type alone is not enough.'},
  /* Module 6 */
  'b-m6-l1':{q:'How do you get the number of elements in an array named arr?',opts:['arr.size()','arr.count','arr.length','arr.length()'],correct:2,explain:'Arrays expose length as a field (no parentheses): arr.length. Compare with String.length() which is a method.'},
  'b-m6-l2':{q:'What is the last valid index of int[] nums = new int[5]?',opts:['5','0','4','1'],correct:2,explain:'Arrays are zero-indexed. With 5 elements, valid indices are 0–4. Index 5 would throw ArrayIndexOutOfBoundsException.'},
  'b-m6-l3':{q:'Which loop is best when you only need element values, not indices?',opts:['while loop','do-while loop','classic for loop','for-each loop'],correct:3,explain:'The for-each (enhanced for) loop is cleaner when you don\'t need the index: for (int n : nums)'},
  'b-m6-l4':{q:'How do you access row 1, column 2 of a 2D array named grid?',opts:['grid(1,2)','grid[2][1]','grid[1,2]','grid[1][2]'],correct:3,explain:'2D arrays use two separate index operators: grid[row][col], so grid[1][2] for row 1, column 2.'},
  /* Module 7 */
  'b-m7-l1':{q:'Which import statement is required to use Scanner?',opts:['import java.io.Scanner','import java.lang.Scanner','import java.system.Scanner','import java.util.Scanner'],correct:3,explain:'Scanner lives in the java.util package. You must import it with: import java.util.Scanner;'},
  'b-m7-l2':{q:'Which Scanner method reads an entire line including spaces?',opts:['next()','readLine()','nextLine()','nextString()'],correct:2,explain:'nextLine() reads up to the newline character and includes spaces. next() only reads one word.'},
  'b-m7-l3':{q:'Which Scanner method reads the next integer from input?',opts:['readInt()','nextInteger()','getInt()','nextInt()'],correct:3,explain:'Scanner.nextInt() parses and returns the next token as an int, throwing InputMismatchException if it isn\'t one.'},
  'b-m7-l4':{q:'Which method checks if the next token can be read as an int without consuming it?',opts:['checkInt()','peekInt()','hasNextInt()','isNextInt()'],correct:2,explain:'hasNextInt() returns true if the next input token is a valid int. It peeks at the input without consuming it.'},
  /* Module 8 */
  'b-m8-l1':{q:'Which keyword creates a new object in Java?',opts:['create','object','make','new'],correct:3,explain:'The new keyword allocates memory and calls the constructor: Dog d = new Dog();'},
  'b-m8-l2':{q:'A constructor has the same ___ as the class.',opts:['return type','parameter count','name','access modifier'],correct:2,explain:'Constructors must share the exact name of their class and have no return type — not even void.'},
  'b-m8-l3':{q:'Instance methods can directly access instance variables because ___.',opts:['They are declared static','They share the same memory address','They belong to the same object','Java copies variables into the method'],correct:2,explain:'Instance methods operate on the specific object they\'re called on, so they naturally have access to that object\'s fields.'},
  'b-m8-l4':{q:'What does this refer to inside an instance method?',opts:['The class itself','A copy of the object','The superclass','The current object (the caller)'],correct:3,explain:'this is a reference to the specific object instance the method was called on — used to distinguish fields from parameters.'},

  /* ── Intermediate: Inheritance ─────────────────────────────── */
  'i-l1'    :{q:'Which keyword makes one class inherit from another?',opts:['implements','inherits','extends','uses'],correct:2,explain:'extends creates an IS-A relationship: class Dog extends Animal means Dog IS-A Animal and inherits all non-private members.'},
  'i-l2'    :{q:'Which annotation verifies you are correctly overriding a method?',opts:['@Inherit','@Super','@Override','@Polymorphic'],correct:2,explain:'@Override asks the compiler to confirm a matching method exists in the parent; a typo in the method name becomes a compile error instead of a silent new method.'},
  'i-l3'    :{q:'When does Java decide which overridden method to call?',opts:['At compile time based on variable type','At runtime based on object type','When you cast the object','It always calls the parent version'],correct:1,explain:'Dynamic dispatch runs at runtime: Java looks at the actual object type, not the reference type, to pick the correct method.'},
  'i-m1-l4' :{q:'What does super() do when called inside a constructor?',opts:['Creates a new parent object','Calls the current constructor again','Calls the parent class constructor','Copies parent fields into the child'],correct:2,explain:'super() forwards the call to the matching parent constructor. It must be the very first statement in the child constructor.'},

  /* ── Intermediate: Interfaces & Abstract ───────────────────── */
  'i-m2-l1' :{q:'Which keyword declares a class that cannot be instantiated?',opts:['static','final','abstract','interface'],correct:2,explain:'abstract classes cannot be instantiated with new. They are designed to be extended; subclasses must implement any abstract methods.'},
  'i-m2-l2' :{q:'What modifier are interface methods implicitly given in Java 8+?',opts:['private','abstract','static','final'],correct:1,explain:'Interface methods without a body are implicitly public abstract. Default methods (with body) are public default.'},
  'i-m2-l3' :{q:'How many interfaces can a single Java class implement?',opts:['Only 1','Only 2','Maximum 3','Unlimited'],correct:3,explain:'Java supports implementing unlimited interfaces: class Foo implements A, B, C { }. This is the workaround for single-class inheritance.'},
  'i-m2-l4' :{q:'An interface differs from an abstract class in that it ___',opts:['Can have constructors','Cannot have any method bodies','Supports multiple implementation','Uses extends keyword'],correct:2,explain:'A class can implement many interfaces but extend only one class — making interfaces the mechanism for multiple-inheritance-like behaviour.'},

  /* ── Intermediate: Exception Handling ──────────────────────── */
  'i-m3-l1' :{q:'Which block always executes whether or not an exception was thrown?',opts:['catch','try','finally','throw'],correct:2,explain:'finally always runs after try/catch, making it ideal for cleanup code like closing files or releasing resources.'},
  'i-m3-l2' :{q:'RuntimeException subclasses are called ___',opts:['Checked exceptions','Errors','Unchecked exceptions','Fatal exceptions'],correct:2,explain:'Unchecked (runtime) exceptions do not require a try-catch or throws declaration. Checked exceptions do.'},
  'i-m3-l3' :{q:'Which statement manually triggers an exception?',opts:['catch','raise','throw','throws'],correct:2,explain:'throw new IllegalArgumentException("msg") creates and throws an exception immediately. throws in a method signature declares what may be thrown.'},
  'i-m3-l4' :{q:'To create a custom checked exception your class should extend ___',opts:['Throwable','Error','RuntimeException','Exception'],correct:3,explain:'Extending Exception makes it checked (callers must handle it). Extending RuntimeException makes it unchecked.'},

  /* ── Intermediate: Collections ──────────────────────────────── */
  'i-m4-l1' :{q:'What import is needed to use ArrayList?',opts:['java.lang.ArrayList','java.util.ArrayList','java.io.ArrayList','java.core.ArrayList'],correct:1,explain:'ArrayList lives in java.util. Import with: import java.util.ArrayList;'},
  'i-m4-l2' :{q:'Which HashMap method returns a value (or null) for a given key?',opts:['fetch()','retrieve()','get()','find()'],correct:2,explain:'map.get(key) returns the value for that key, or null if the key does not exist. Use getOrDefault() to supply a fallback.'},
  'i-m4-l3' :{q:'Which loop is best for iterating every element in an ArrayList?',opts:['do-while','indexed for only','for-each (enhanced for)','while only'],correct:2,explain:'The for-each loop (for (String s : list)) is the cleanest way to visit every element when you do not need the index.'},
  'i-m4-l4' :{q:'What is the key property of a HashSet?',opts:['Elements are sorted','Elements can repeat','Elements are indexed','No duplicate elements'],correct:3,explain:'A HashSet stores only unique elements. Adding a duplicate silently does nothing. Order is not guaranteed.'},

  /* ── Intermediate: Generics ─────────────────────────────────── */
  'i-m5-l1' :{q:'In class Box<T>, what does T represent?',opts:['A primitive type','A fixed class called T','A type parameter replaced at use','The return type'],correct:2,explain:'T is a type parameter — a placeholder replaced with a real type (e.g. Box<String>) when the class is used.'},
  'i-m5-l2' :{q:'Generic methods declare the type parameter ___',opts:['After the return type','Before the return type','Inside the method body','In the class definition'],correct:1,explain:'Generic method syntax: <T> T methodName(T arg) { } — the <T> appears before the return type.'},
  'i-m5-l3' :{q:'<T extends Number> means T must be ___',opts:['Exactly Number','A subclass of Number or Number itself','A superclass of Number','Any object'],correct:1,explain:'An upper bound <T extends Number> constrains T to Number or any of its subclasses like Integer or Double.'},
  'i-m5-l4' :{q:'What does the wildcard ? represent in generics?',opts:['Any single character','An unknown type','A null value','A primitive placeholder'],correct:1,explain:'? is an unknown type. List<?> accepts a list of any type. <? extends Foo> is an upper-bounded wildcard.'},

  /* ── Intermediate: File I/O ─────────────────────────────────── */
  'i-m6-l1' :{q:'Which class is commonly used to read text files line by line?',opts:['FileInputStream','DataInputStream','Scanner','ObjectInputStream'],correct:2,explain:'new Scanner(new File("file.txt")) lets you use nextLine() to read a text file line by line.'},
  'i-m6-l2' :{q:'PrintWriter\'s println() writes text and then ___',opts:['Flushes the buffer','Appends a newline','Closes the file','Creates a new file'],correct:1,explain:'println() appends a platform newline after the text. Call close() or flush() to ensure data is written from the buffer to disk.'},
  'i-m6-l3' :{q:'Which File method checks if a path refers to an existing directory?',opts:['isFolder()','isDirectory()','isDir()','checkDirectory()'],correct:1,explain:'file.isDirectory() returns true if the path exists and is a directory. isFile() checks for a regular file.'},
  'i-m6-l4' :{q:'BufferedReader improves file reading performance by ___',opts:['Compressing data','Reading data in chunks into memory','Skipping blank lines','Auto-closing the file'],correct:1,explain:'BufferedReader wraps a Reader and reads large chunks of data into a buffer, reducing the number of expensive I/O operations.'},

  /* ── Intermediate: Enums ────────────────────────────────────── */
  'i-m7-l1' :{q:'What keyword defines an enumeration type?',opts:['const','type','define','enum'],correct:3,explain:'enum Season { SPRING, SUMMER, AUTUMN, WINTER } defines four named constants of type Season.'},
  'i-m7-l2' :{q:'Enum constants are implicitly ___',opts:['private static','public static final','protected final','package-private'],correct:1,explain:'Enum constants are public static final instances of their enum type — that is why they are accessed as Season.SUMMER.'},
  'i-m7-l3' :{q:'Using an enum in a switch avoids the need for ___',opts:['break statements','default cases','integer comparisons','imports'],correct:2,explain:'Switching on an enum is cleaner and type-safe: you compare named constants instead of magic integer values.'},
  'i-m7-l4' :{q:'What does Enum.ordinal() return?',opts:['The enum name as a String','The number of constants','The zero-based position in the enum','The hash code'],correct:2,explain:'ordinal() returns the zero-based position where the constant was declared. SPRING.ordinal() == 0, SUMMER.ordinal() == 1, etc.'},

  /* ── Intermediate: Recursion ────────────────────────────────── */
  'i-m8-l1' :{q:'Every recursive method must have a ___',opts:['loop','static modifier','base case','helper method'],correct:2,explain:'The base case returns a result without recursing. Without it the method calls itself forever, causing a StackOverflowError.'},
  'i-m8-l2' :{q:'What is the base case for factorial(n)?',opts:['n == 10','n < 0','n == 0 or n == 1 → return 1','n == 2'],correct:2,explain:'factorial(0) = 1 and factorial(1) = 1 by definition. These stop the recursion from going below 1.'},
  'i-m8-l3' :{q:'Binary search recursively ___',opts:['Sorts the array first','Checks every element','Divides the search range in half each call','Iterates forward one step'],correct:2,explain:'Binary search halves the remaining range on each call, giving O(log n) time — far faster than linear search.'},
  'i-m8-l4' :{q:'A StackOverflowError from recursion is caused by ___',opts:['Too much heap memory','An infinite or too-deep recursive call chain','Using the wrong data type','Missing return statement'],correct:1,explain:'Each method call takes stack space. Too many nested recursive calls exhaust the stack and throw StackOverflowError.'},

  /* ── Professional: Design Patterns ─────────────────────────── */
  'p-l1'    :{q:'How does the Singleton pattern prevent multiple instances?',opts:['Uses abstract constructor','Throws exception after first use','Private constructor + static instance field','Uses final class modifier'],correct:2,explain:'A private constructor blocks new Singleton(); the static getInstance() method returns the one shared instance, creating it lazily if needed.'},
  'p-l2'    :{q:'The Factory pattern\'s key benefit is ___',opts:['Ensuring only one object exists','Decoupling object creation from usage code','Letting objects observe each other','Sharing state across objects'],correct:1,explain:'A factory method returns an object without exposing the creation logic. The caller asks for a product; the factory decides which concrete class to instantiate.'},
  'p-l3'    :{q:'In the Observer pattern, observers are notified via ___',opts:['Direct field access','Polling in a loop','A shared static variable','A callback / update method'],correct:3,explain:'The Subject (Observable) calls update() on each registered Observer when its state changes, decoupling the subject from its dependants.'},
  'p-m1-l4' :{q:'The Builder pattern is most useful when a class has ___',opts:['No fields','Only one constructor parameter','Many optional constructor parameters','Exactly two fields'],correct:2,explain:'Builder avoids telescoping constructors. You chain setter-like methods (builder.name("x").age(5)) and call build() to create the object.'},

  /* ── Professional: Multithreading ──────────────────────────── */
  'p-m2-l1' :{q:'Which class can you extend to create a thread?',opts:['Runnable','Executor','Thread','Callable'],correct:2,explain:'Extend Thread and override run(). Call start() (not run() directly) to execute in a new OS thread.'},
  'p-m2-l2' :{q:'What is the advantage of Callable over Runnable?',opts:['Callable runs faster','Callable can return a value and throw checked exceptions','Callable needs no thread','Callable is simpler to write'],correct:1,explain:'Callable<V> has call() which returns V and can throw checked exceptions. Runnable\'s run() returns void.'},
  'p-m2-l3' :{q:'What problem does synchronized solve?',opts:['Memory leaks','Slow I/O','Race conditions on shared data','Too many threads'],correct:2,explain:'synchronized ensures only one thread executes the marked block/method at a time, preventing race conditions on shared mutable state.'},
  'p-m2-l4' :{q:'ExecutorService manages a ___',opts:['Single thread','File connection pool','Thread pool','Database connection'],correct:2,explain:'ExecutorService abstracts thread creation into a pool. You submit tasks; the service assigns them to available threads, reusing them efficiently.'},

  /* ── Professional: Streams & Lambdas ───────────────────────── */
  'p-m3-l1' :{q:'A lambda expression is a shorthand for ___',opts:['A for loop','An anonymous class implementing a functional interface','A static method','A constructor call'],correct:1,explain:'() -> expr is syntactic sugar for new FunctionalInterface() { public T method() { return expr; } }. Much less boilerplate.'},
  'p-m3-l2' :{q:'Stream operations are divided into ___ and terminal operations.',opts:['Source','Final','Intermediate','Starting'],correct:2,explain:'Intermediate operations (filter, map, sorted) are lazy and return a new Stream. Terminal operations (collect, forEach, count) trigger execution.'},
  'p-m3-l3' :{q:'list.stream().map(x -> x*2).collect(...) ___',opts:['Filters elements','Sorts the list','Doubles every element','Removes duplicates'],correct:2,explain:'map() transforms each element using the provided function, producing a new stream of doubled values.'},
  'p-m3-l4' :{q:'Collectors.toList() is used with ___',opts:['filter()','forEach()','collect()','map()'],correct:2,explain:'stream.collect(Collectors.toList()) gathers stream elements into a new List. collect() is the terminal operation that triggers the pipeline.'},

  /* ── Professional: Optional & Functional ───────────────────── */
  'p-m4-l1' :{q:'Optional is used to represent ___',opts:['A fast list','A value that may or may not be present','A thread-safe variable','An immutable string'],correct:1,explain:'Optional<T> is a container that either holds a non-null value (isPresent()) or is empty (isEmpty()), forcing callers to handle the absent case.'},
  'p-m4-l2' :{q:'A functional interface must have exactly ___ abstract method.',opts:['Zero','Three','Two','One'],correct:3,explain:'@FunctionalInterface enforces exactly one abstract method, which is what a lambda or method reference provides the body for.'},
  'p-m4-l3' :{q:'Predicate<T> test() returns ___',opts:['T','void','int','boolean'],correct:3,explain:'Predicate<T> represents a boolean-valued function. test(t) evaluates the condition and returns true or false.'},
  'p-m4-l4' :{q:'String::toUpperCase is an example of a ___',opts:['Lambda expression','Anonymous class','Method reference','Static block'],correct:2,explain:'Method references (Class::method) are a compact alternative to lambdas: str -> str.toUpperCase() becomes String::toUpperCase.'},

  /* ── Professional: SOLID ────────────────────────────────────── */
  'p-m5-l1' :{q:'Single Responsibility Principle says a class should have ___',opts:['Only static methods','Only one field','One reason to change','No dependencies'],correct:2,explain:'SRP: a class should do one job. If it changes for two different reasons it has two responsibilities and should be split.'},
  'p-m5-l2' :{q:'Open/Closed Principle means code is ___ for extension but ___ for modification.',opts:['closed / open','open / closed','open / open','closed / closed'],correct:1,explain:'Add new features by extending (new subclass/implementation) rather than editing existing tested code, keeping it stable.'},
  'p-m5-l3' :{q:'Liskov Substitution states that a subclass must ___',opts:['Override all methods','Never override','Be usable wherever the parent is expected','Have fewer methods'],correct:2,explain:'LSP: anywhere a base type is used you should be able to substitute a subtype without breaking program correctness.'},
  'p-m5-l4' :{q:'Dependency Inversion says high-level modules should depend on ___',opts:['Concrete classes','Interfaces/abstractions','Static methods','Singletons'],correct:1,explain:'DIP: depend on abstractions (interfaces), not concretions (specific classes). This decouples modules and eases testing/swapping.'},

  /* ── Professional: JVM Internals ───────────────────────────── */
  'p-m6-l1' :{q:'Which JVM component converts bytecode to machine code at runtime?',opts:['ClassLoader','Garbage Collector','JIT Compiler','Stack Frame'],correct:2,explain:'The Just-In-Time (JIT) compiler compiles frequently-executed bytecode to native machine code, dramatically improving performance.'},
  'p-m6-l2' :{q:'Where are object instances stored in the JVM?',opts:['Method area','Stack','Heap','Register'],correct:2,explain:'The heap stores all object instances and arrays. The stack stores method frames with local variables and references to heap objects.'},
  'p-m6-l3' :{q:'When does the Garbage Collector reclaim memory?',opts:['When the stack is full','When you call delete()','When an object has no more strong references','Every 10 seconds'],correct:2,explain:'GC tracks references. When no reachable reference points to an object it is eligible for collection. You cannot force this moment.'},
  'p-m6-l4' :{q:'The volatile keyword guarantees ___',opts:['Only one thread runs','The variable is never null','Thread-safe compound operations','Visibility of changes across threads'],correct:3,explain:'volatile ensures writes to a variable are immediately visible to all threads. It does NOT make compound operations (check-then-act) atomic.'},

  /* ── Professional: JUnit ────────────────────────────────────── */
  'p-m7-l1' :{q:'Which annotation marks a JUnit 5 test method?',opts:['@Test5','@Unit','@Test','@Run'],correct:2,explain:'@Test (from org.junit.jupiter.api) marks a method as a test. JUnit discovers and runs all @Test methods automatically.'},
  'p-m7-l2' :{q:'assertEquals(expected, actual) fails when ___',opts:['Both are null','Expected equals actual','They are different types','Expected does not equal actual'],correct:3,explain:'The assertion fails if expected != actual, reporting both values to help you diagnose the difference.'},
  'p-m7-l3' :{q:'@BeforeEach runs ___',opts:['Once before all tests','After every test','Before the class loads','Before each individual test method'],correct:3,explain:'@BeforeEach creates a fresh state before every test, ensuring tests are independent. @BeforeAll runs once before all tests in the class.'},
  'p-m7-l4' :{q:'Mockito\'s when(...).thenReturn(...) is used to ___',opts:['Run the real method','Stub a method with a fake return value','Delete a method','Verify a method ran'],correct:1,explain:'Stubbing defines what a mock returns for given inputs without running real code. Useful for isolating the unit under test.'},

  /* ── Professional: REST API ─────────────────────────────────── */
  'p-m8-l1' :{q:'In REST, which HTTP method is used to retrieve a resource?',opts:['POST','PUT','DELETE','GET'],correct:3,explain:'GET retrieves resources without side effects. POST creates, PUT replaces, PATCH partially updates, DELETE removes.'},
  'p-m8-l2' :{q:'Which Spring Boot annotation marks the application entry point?',opts:['@Controller','@SpringApplication','@SpringBootApplication','@EnableApp'],correct:2,explain:'@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan — everything needed to bootstrap a Spring Boot app.'},
  'p-m8-l3' :{q:'@GetMapping("/users") maps a method to ___',opts:['POST /users','Any /users request','PUT /users','GET /users'],correct:3,explain:'@GetMapping is a shortcut for @RequestMapping(method=GET). The method handles HTTP GET requests to /users.'},
  'p-m8-l4' :{q:'@RequestBody annotates a parameter that ___',opts:['Reads a URL path variable','Reads a query parameter','Deserializes the JSON request body into an object','Sends the HTTP response'],correct:2,explain:'@RequestBody tells Spring to deserialize the incoming JSON (or XML) body into the Java object parameter automatically.'},
};

/* ════════════════════════════════════════════════════════════
   MODULE QUIZ DATA  (5 questions per beginner module)
══════════════════════════════════════════════════════════════ */
const MODULE_QUIZ_DATA = {
  /* ── Module 1: Getting Started ─────────────────────────── */
  'b-m1': { title:'Getting Started with Java', xpReward:50, questions:[
    { q:'Java source files use which file extension?',
      opts:['.class','.jar','.java','.jv'], correct:2,
      explain:'Java source code lives in .java files. javac compiles them to .class bytecode files.' },
    { q:'What does JVM stand for?',
      opts:['Java Verified Module','Java Virtual Machine','Java Version Manager','Java Variable Memory'], correct:1,
      explain:'The Java Virtual Machine (JVM) executes bytecode and provides platform independence.' },
    { q:'Which keyword begins a class definition?',
      opts:['class','define','type','object'], correct:0,
      explain:'class is the keyword: public class MyClass { } — it declares a new class.' },
    { q:'Which is a valid Java String declaration?',
      opts:["String s = 'hi'",'String s = "hi"','string s = "hi"','str s = "hi"'], correct:1,
      explain:'String (capital S) is a class. Use double quotes: String s = "hi";' },
    { q:"Java's WORA principle means compiled code ___",
      opts:['Runs everywhere a JVM exists','Must be rewritten per OS','Is read-only after compilation','Only runs on Windows/Linux'], correct:0,
      explain:'Write Once Run Anywhere — bytecode compiled once runs on any JVM-equipped platform without recompilation.' },
  ]},
  /* ── Module 2: Operators ────────────────────────────────── */
  'b-m2': { title:'Operators', xpReward:50, questions:[
    { q:'What is the result of 15 % 4?',
      opts:['2','3','4','0'], correct:1,
      explain:'15 ÷ 4 = 3 with remainder 3. The % modulo operator returns that remainder.' },
    { q:'In a standalone statement, x++ and ++x ___',
      opts:['x++ increments by 2','Behave identically','++x is invalid Java','x++ is invalid Java'], correct:1,
      explain:"As standalone statements the result isn't assigned, so both simply increment x by 1." },
    { q:'Which operator tests inequality in Java?',
      opts:['<>','!','!=','≠'], correct:2,
      explain:"!= is Java's not-equal operator. <> is used in SQL/VB but not Java." },
    { q:'What does x |= 3 do?',
      opts:['x = x XOR 3','x = 3','x = x AND 3','x = x OR 3'], correct:3,
      explain:'|= is the compound bitwise OR assignment: x = x | 3.' },
    { q:'String content should be compared with ___',
      opts:['===','.equals()','==','compare()'], correct:1,
      explain:'== compares object references (memory addresses). Use .equals() to compare String content.' },
  ]},
  /* ── Module 3: Control Flow ─────────────────────────────── */
  'b-m3': { title:'Control Flow', xpReward:50, questions:[
    { q:'Without break, what happens after a matching switch case?',
      opts:['An exception is thrown','Execution falls through to the next case','Only that case runs','The switch re-evaluates'], correct:1,
      explain:'Fall-through is default: without break, execution continues into the next case body.' },
    { q:'Ternary equivalent of: if(x>0) y=1; else y=-1;',
      opts:['y = x>0 ? 1 : -1','y = (x>0) : 1 ? -1','y = x>0 ? -1 : 1','y = x>0 ?? 1 : -1'], correct:0,
      explain:'Ternary syntax: condition ? valueIfTrue : valueIfFalse → y = x > 0 ? 1 : -1.' },
    { q:'A switch statement can match on which type?',
      opts:['double','String','float','boolean'], correct:1,
      explain:'switch supports int, char, String, and enum types. double and float are not allowed.' },
    { q:'If multiple else-if conditions are true, Java executes ___',
      opts:['All of them','Only the first matching one','The last matching one','None of them'], correct:1,
      explain:'Java evaluates top-to-bottom and runs only the FIRST branch whose condition is true, then exits.' },
    { q:'Result of: String r = 5>3 ? "big" : "small";',
      opts:['Compile error','"small"','null','"big"'], correct:3,
      explain:'5 > 3 is true, so the ternary takes the left branch and r = "big".' },
  ]},
  /* ── Module 4: Loops ────────────────────────────────────── */
  'b-m4': { title:'Loops', xpReward:50, questions:[
    { q:'How many times does for(int i=1; i<=3; i++) run?',
      opts:['4','3','2','1'], correct:1,
      explain:'i starts at 1, runs for i=1, 2, 3 (while i<=3), then stops. That\'s 3 iterations.' },
    { q:'Which keyword immediately exits a loop?',
      opts:['break','stop','exit','return'], correct:0,
      explain:'break terminates the innermost loop or switch and resumes execution after it.' },
    { q:'A do-while body executes at least ___',
      opts:['0 times','2 times','1 time','3 times'], correct:2,
      explain:'do-while always runs the body FIRST, then checks the condition — so at minimum once.' },
    { q:'In a while loop, the condition is checked ___',
      opts:['After each iteration','Only once at the start','It alternates','Before each iteration'], correct:3,
      explain:'while evaluates its condition BEFORE each iteration; if false initially the body never runs.' },
    { q:'What does continue do inside a for loop?',
      opts:['Ends the loop','Skips to the next iteration','Pauses execution','Restarts from i=0'], correct:1,
      explain:'continue skips the remaining code in the current iteration and jumps to the update step (i++).' },
  ]},
  /* ── Module 5: Methods ──────────────────────────────────── */
  'b-m5': { title:'Methods', xpReward:50, questions:[
    { q:'Which modifier lets a method be called without an object?',
      opts:['public','static','protected','final'], correct:1,
      explain:'static methods belong to the class, not an instance. Call them as ClassName.method().' },
    { q:'Can overloading be done by changing only the return type?',
      opts:['No — parameter list must differ','Yes, always','Yes, if the class is abstract','Only for static methods'], correct:0,
      explain:'Overloading requires different parameter lists (type, count, or order). Return type alone is insufficient.' },
    { q:'Which keyword sends a value back from a method?',
      opts:['give','return','pass','send'], correct:1,
      explain:'return exits the method and optionally provides a value to the caller.' },
    { q:'Java passes primitive arguments ___',
      opts:['By reference','By value (a copy)','By address','By pointer'], correct:1,
      explain:"Java copies the primitive's value. Modifying the parameter doesn't affect the original variable." },
    { q:'Which method signature is valid Java?',
      opts:['void greet static()','greet void static()','static void greet()','void int greet()'], correct:2,
      explain:'Correct order: modifiers → return type → name(params). static void greet() is valid.' },
  ]},
  /* ── Module 6: Arrays ───────────────────────────────────── */
  'b-m6': { title:'Arrays', xpReward:50, questions:[
    { q:'What does int[][] grid = new int[4][2]; create?',
      opts:['A 4-element 1D array','A 4-row, 2-column 2D array','A 2-element array','Invalid syntax'], correct:1,
      explain:'new int[4][2] creates a 2D array: 4 rows and 2 columns, 8 cells total.' },
    { q:'Accessing index 5 in a 5-element array throws ___',
      opts:['ArrayIndexOutOfBoundsException','NullPointerException','Nothing — returns 0','IndexOutOfBoundsException'], correct:0,
      explain:'Valid indices are 0–4. Index 5 causes ArrayIndexOutOfBoundsException at runtime.' },
    { q:'After Arrays.sort() on {3,1,2}, what is arr[0]?',
      opts:['3','2','1','0'], correct:2,
      explain:'Arrays.sort() sorts ascending: {1,2,3}. arr[0] is the smallest element, 1.' },
    { q:'The for-each loop CANNOT be used to ___',
      opts:['Print elements','Sum elements','Iterate all values','Modify original array values via the loop variable'], correct:3,
      explain:"The loop variable (e.g. int n) is a copy. Writing to n doesn't change the array element." },
    { q:'Default value of elements in new int[5] is ___',
      opts:['0','-1','1','null'], correct:0,
      explain:'Java initialises int array elements to 0. Object arrays initialise to null.' },
  ]},
  /* ── Module 7: User Input (Scanner) ─────────────────────── */
  'b-m7': { title:'User Input (Scanner)', xpReward:50, questions:[
    { q:'After nextInt(), calling nextLine() immediately returns ___',
      opts:['The next full user line','An empty string (leftover newline)','A NumberFormatException','The same integer'], correct:1,
      explain:'nextInt() leaves the \\n in the buffer. nextLine() reads it, returning "". Add an extra nextLine() to skip it.' },
    { q:'Which Scanner method reads a decimal number?',
      opts:['nextFloat()','nextDecimal()','nextDouble()','getDouble()'], correct:2,
      explain:'nextDouble() parses and returns the next token as a double-precision floating-point number.' },
    { q:'Which import is required for Scanner?',
      opts:['java.util.Scanner','java.lang.Scanner','java.io.Scanner','java.system.Scanner'], correct:0,
      explain:'Scanner lives in the java.util package: import java.util.Scanner;' },
    { q:'How do you create a Scanner for keyboard input?',
      opts:['new Scanner(System.in)','new Scanner(stdin)','new Scanner(keyboard)','new Scanner(System.input)'], correct:0,
      explain:'System.in is the standard input stream. Wrap it: Scanner sc = new Scanner(System.in);' },
    { q:'Why should you call scanner.close() when done?',
      opts:['Java requires it to compile','To free underlying system resources','To flush the input buffer','To reset the scanner'], correct:1,
      explain:'Closing the Scanner releases the underlying InputStream and prevents resource leaks.' },
  ]},
  /* ── Module 8: Basic OOP ────────────────────────────────── */
  'b-m8': { title:'Basic OOP', xpReward:50, questions:[
    { q:'A class in Java is best described as ___',
      opts:['A running program instance','A blueprint for creating objects','An imported library','A method that creates variables'], correct:1,
      explain:'A class defines structure and behaviour. Objects are individual instances created from that blueprint.' },
    { q:'If no constructor is defined, Java provides ___',
      opts:['No constructor (compile error)','A static factory method','A default no-argument constructor','A copy constructor'], correct:2,
      explain:'Java inserts a default constructor with no parameters and an empty body if you write none.' },
    { q:'What does this.name = name do in a constructor?',
      opts:['Copies the field to the parameter','Declares a new variable','Sets the parameter to the field','Assigns the parameter value to the instance field'], correct:3,
      explain:'this.name refers to the instance field; name is the parameter. The field receives the parameter value.' },
    { q:'How many constructors can a class have?',
      opts:['Only 1','Any number (overloaded)','Maximum 2','Only if it extends another class'], correct:1,
      explain:'Constructors can be overloaded — a class may have many, each with different parameter lists.' },
    { q:'Which access modifier restricts access to the same class only?',
      opts:['protected','package','public','private'], correct:3,
      explain:'private members are accessible only within the class that declares them — the strictest access level.' },
  ]},
};

/* ════════════════════════════════════════════════════════════
   QUIZ STATE & FUNCTIONS  (per-lesson)
══════════════════════════════════════════════════════════════ */
let quizState = null;

function openLessonQuiz(lessonId, xp) {
  const qdata = LESSON_QUIZ_DATA[lessonId];
  if (!qdata) { doCompleteLesson(lessonId, xp); return; }

  quizState = { lessonId, xp, answered: false };

  const existing = document.getElementById('quizOverlay');
  if (existing) existing.remove();

  const letters = ['A','B','C','D'];
  const overlay = document.createElement('div');
  overlay.className = 'quiz-overlay';
  overlay.id = 'quizOverlay';
  overlay.innerHTML = `
    <div class="quiz-modal">
      <div class="quiz-modal-head">
        <div class="quiz-modal-title">📝 Quick Check</div>
        <button class="quiz-close" onclick="closeQuizModal()">✕</button>
      </div>
      <div class="quiz-question">${escHtml(qdata.q)}</div>
      <div class="quiz-options">
        ${qdata.opts.map((opt,i) => `
          <button class="quiz-opt" id="qOpt${i}" onclick="selectQuizAnswer(${i})">
            <span class="quiz-opt-letter">${letters[i]}</span>
            <span>${escHtml(opt)}</span>
          </button>`).join('')}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
    </div>`;
  document.body.appendChild(overlay);
}

function selectQuizAnswer(idx) {
  if (!quizState || quizState.answered) return;
  quizState.answered = true;

  const qdata     = LESSON_QUIZ_DATA[quizState.lessonId];
  const isCorrect = idx === qdata.correct;

  for (let i = 0; i < qdata.opts.length; i++) {
    const btn = document.getElementById(`qOpt${i}`);
    if (!btn) continue;
    btn.disabled = true;
    if (i === qdata.correct) btn.classList.add('correct');
    else if (i === idx)      btn.classList.add('wrong');
  }

  const fb = document.getElementById('quizFeedback');
  if (fb) {
    fb.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
    fb.innerHTML = isCorrect
      ? `<span class="quiz-feedback-icon">✅</span><span><b>Correct!</b> ${escHtml(qdata.explain)}</span>`
      : `<span class="quiz-feedback-icon">✗</span><span><b>Not quite.</b> ${escHtml(qdata.explain)}</span>`;
  }

  if (isCorrect) {
    const saved = { ...quizState };
    setTimeout(() => {
      closeQuizModal();
      doCompleteLesson(saved.lessonId, saved.xp);
    }, 1600);
  } else {
    setTimeout(() => {
      if (quizState) {
        quizState.answered = false;
        openLessonQuiz(quizState.lessonId, quizState.xp);
      }
    }, 2800);
  }
}

function closeQuizModal() {
  const el = document.getElementById('quizOverlay');
  if (el) el.remove();
  quizState = null;
}

/* ════════════════════════════════════════════════════════════
   MODULE QUIZ  (5 questions, one at a time, pass = 4/5)
══════════════════════════════════════════════════════════════ */
let mqState = null; // { modId, qs:[], idx:0, results:[], score:0, finished:false }

function openModuleQuiz(modId) {
  const qdata = MODULE_QUIZ_DATA[modId];
  if (!qdata) return;
  mqState = { modId, qs: qdata.questions, idx: 0, results: [], score: 0, finished: false };
  _renderModuleQuizModal();
}

function _renderModuleQuizModal() {
  const existing = document.getElementById('modQuizOverlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'quiz-overlay';
  overlay.id = 'modQuizOverlay';

  if (mqState.finished) {
    _renderMQResults(overlay);
  } else {
    _renderMQQuestion(overlay);
  }
  document.body.appendChild(overlay);
}

function _renderMQQuestion(overlay) {
  const q       = mqState.qs[mqState.idx];
  const letters = ['A','B','C','D'];
  const total   = mqState.qs.length;
  const dotDefs = mqState.qs.map((_, i) => {
    let cls = 'mq-dot';
    if (i < mqState.results.length) cls += mqState.results[i] ? ' pass' : ' fail';
    else if (i === mqState.idx)      cls += ' current';
    return `<div class="${cls}"></div>`;
  }).join('');

  overlay.innerHTML = `
    <div class="quiz-modal">
      <div class="quiz-modal-head">
        <div class="quiz-modal-title">📝 Module Quiz · ${MODULE_QUIZ_DATA[mqState.modId].title}</div>
        <button class="quiz-close" onclick="closeMQ()">✕</button>
      </div>
      <div class="mq-prog">${dotDefs}</div>
      <div class="mq-counter">Question ${mqState.idx + 1} of ${total}</div>
      <div class="quiz-question">${escHtml(q.q)}</div>
      <div class="quiz-options" id="mqOpts">
        ${q.opts.map((opt, i) => `
          <button class="quiz-opt" id="mqOpt${i}" onclick="answerMQ(${i})">
            <span class="quiz-opt-letter">${letters[i]}</span>
            <span>${escHtml(opt)}</span>
          </button>`).join('')}
      </div>
      <div class="quiz-feedback" id="mqFeedback"></div>
      <button class="mq-next-btn" id="mqNextBtn" onclick="nextMQ()">
        ${mqState.idx + 1 < total ? 'Next Question →' : 'See Results →'}
      </button>
    </div>`;
}

function answerMQ(idx) {
  if (!mqState || mqState.finished) return;
  const q         = mqState.qs[mqState.idx];
  const isCorrect = idx === q.correct;

  mqState.results.push(isCorrect);
  if (isCorrect) mqState.score++;

  // Disable all options
  document.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
  const correctBtn = document.getElementById(`mqOpt${q.correct}`);
  const chosenBtn  = document.getElementById(`mqOpt${idx}`);
  if (correctBtn) correctBtn.classList.add('correct');
  if (!isCorrect && chosenBtn) chosenBtn.classList.add('wrong');

  // Update current dot
  const dots = document.querySelectorAll('.mq-dot');
  if (dots[mqState.idx]) {
    dots[mqState.idx].classList.remove('current');
    dots[mqState.idx].classList.add(isCorrect ? 'pass' : 'fail');
  }

  // Show feedback
  const fb = document.getElementById('mqFeedback');
  if (fb) {
    fb.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
    fb.innerHTML = `<span class="quiz-feedback-icon">${isCorrect ? '✅' : '❌'}</span><span>${escHtml(q.explain)}</span>`;
  }

  // Show next button
  const nb = document.getElementById('mqNextBtn');
  if (nb) nb.classList.add('show');
}

function nextMQ() {
  mqState.idx++;
  if (mqState.idx >= mqState.qs.length) {
    mqState.finished = true;
  }
  _renderModuleQuizModal();
}

function _renderMQResults(overlay) {
  const qdata    = MODULE_QUIZ_DATA[mqState.modId];
  const total    = mqState.qs.length;
  const score    = mqState.score;
  const passed   = score >= Math.ceil(total * 0.8); // 80% = 4/5
  const d        = getData();
  const alreadyPassed = d.passedModuleQuizzes.includes(mqState.modId);

  if (passed && !alreadyPassed) {
    mutateData(data => {
      if (!data.passedModuleQuizzes) data.passedModuleQuizzes = [];
      if (!data.passedModuleQuizzes.includes(mqState.modId)) {
        data.passedModuleQuizzes.push(mqState.modId);
        data.xp = (data.xp || 0) + qdata.xpReward;
      }
    });
    launchConfetti();
    showToast(`🏆 Module Quiz Passed! +${qdata.xpReward} XP`, 'xp', 3000);
  }

  const grade = score === 5 ? '🏆 Perfect!' : score >= 4 ? '⭐ Excellent!' : score === 3 ? '👍 Good try!' : '📚 Keep studying!';
  const subtitle = passed
    ? `You passed! The next module is now unlocked.`
    : `You need ${Math.ceil(total * 0.8)}/${total} correct to pass. Review the lessons and try again!`;

  overlay.innerHTML = `
    <div class="quiz-modal">
      <div class="quiz-modal-head">
        <div class="quiz-modal-title">📝 Module Quiz · ${escHtml(qdata.title)}</div>
        <button class="quiz-close" onclick="closeMQ()">✕</button>
      </div>
      <div class="mq-results">
        <div class="mq-ring${passed ? '' : ' fail-ring'}">
          <div class="mq-ring-score">${score}/${total}</div>
          <div class="mq-ring-label">${passed ? 'PASSED' : 'FAILED'}</div>
        </div>
        <div class="mq-res-title">${grade}</div>
        <div class="mq-res-sub">${subtitle}</div>
        <div class="mq-res-btns">
          ${passed
            ? `<button class="mq-res-btn go" onclick="closeMQ()">Continue →</button>`
            : `<button class="mq-res-btn retry" onclick="retryMQ()">↺ Try Again</button>
               <button class="mq-res-btn go" onclick="closeMQ()">Back to Lessons</button>`
          }
        </div>
      </div>
    </div>`;
}

function retryMQ() {
  const modId = mqState.modId;
  openModuleQuiz(modId);
}

function closeMQ() {
  const el = document.getElementById('modQuizOverlay');
  if (el) el.remove();
  mqState = null;
  render();
}

function showLessonCompleteBanner(xp) {
  const div = document.createElement('div');
  div.className = 'mod-complete-overlay';
  div.innerHTML = `<div class="mod-complete-banner"><h2>✅ Lesson Complete!</h2><p>+${xp} XP — Keep it up!</p></div>`;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 3200);
}

/* ════════════════════════════════════════════════════════════
   JAVA PLAYGROUND  (Wandbox API + CodeMirror)
══════════════════════════════════════════════════════════════ */
const _editorCode = {};   // lesId -> user's current code
let   _cm         = null; // active CodeMirror instance
let   _cmLesId    = null; // lesson the CM instance belongs to

function showHint(lesId) {
  const hint = EDITOR_CODE[lesId] || '';
  _editorCode[lesId] = hint;
  if (_cm && _cmLesId === lesId) { _cm.setValue(hint); _cm.focus(); }
}

function clearEditor(lesId) {
  _editorCode[lesId] = '';
  if (_cm && _cmLesId === lesId) { _cm.setValue(''); _cm.focus(); }
  const out = document.getElementById('javaOut_' + lesId);
  if (out) out.style.display = 'none';
}

// safeJson retained for any future proxy-based calls
async function safeJson(resp) {
  const buf   = await resp.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let text;
  // Try pako gzip decompression if magic bytes match
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
    try { text = new TextDecoder().decode(pako.inflate(bytes)); } catch(_) {}
  }
  // Try pako deflate if still unresolved
  if (!text) {
    try { text = new TextDecoder().decode(pako.inflate(bytes)); } catch(_) {}
  }
  // Plain decode fallback
  if (!text) { text = new TextDecoder('utf-8', { fatal: false }).decode(bytes); }
  if (text.trimStart().startsWith('<')) throw new Error('Service returned an error page — try again.');
  return JSON.parse(text);
}

/* ── Java execution helpers ──────────────────────────────── */
function _showJavaResult(out, result) {
  if (result.type === 'compile') {
    out.innerHTML = `<div class="java-out-label">COMPILE ERROR</div><div class="java-out-err">${escHtml(result.msg)}</div>`;
  } else {
    const body = [
      result.stdout && `<div class="java-out-ok">${escHtml(result.stdout)}</div>`,
      result.stderr && `<div class="java-out-err">${escHtml(result.stderr)}</div>`,
      !result.stdout && !result.stderr && `<div class="java-out-info">(no output — did you forget System.out.println?)</div>`,
    ].filter(Boolean).join('');
    out.innerHTML = `<div class="java-out-label">OUTPUT</div>${body}`;
  }
}

async function _judgeRun(code) {
  // Judge0 Community Edition — native CORS, no auth, language_id 62 = Java 13
  const r = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source_code: code, language_id: 62, stdin: '' })
  });
  if (!r.ok) throw new Error(`Judge0 HTTP ${r.status}`);
  const d = await r.json();
  const compOut = (d.compile_output || '').trim();
  const stdout  = (d.stdout         || '').trimEnd();
  const stderr  = (d.stderr         || '').trim();
  if (d.status?.id === 6 || compOut) return { type: 'compile', msg: compOut || 'Compilation failed.' };
  return { type: 'run', stdout, stderr };
}

async function _wandboxRun(code) {
  // Wandbox — native CORS, no auth, openjdk-head
  const r = await fetch('https://wandbox.org/api/compile.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, compiler: 'openjdk-head', stdin: '' })
  });
  if (!r.ok) throw new Error(`Wandbox HTTP ${r.status}`);
  const d = await r.json();
  const compErr = (d.compiler_error || '').trim();
  if (compErr) return { type: 'compile', msg: compErr };
  const stdout = (d.program_output || d.program_message || '').trimEnd();
  return { type: 'run', stdout, stderr: '' };
}

async function runJavaCode(lesId) {
  const code = (_cm && _cmLesId === lesId) ? _cm.getValue() : (_editorCode[lesId] || '');
  const out  = document.getElementById('javaOut_' + lesId);
  const btn  = document.getElementById('javaRunBtn_' + lesId);
  if (!out) return;

  _editorCode[lesId] = code;

  if (!code.trim()) {
    out.style.display = 'block';
    out.innerHTML = '<div class="java-out-label">OUTPUT</div><div class="java-out-info">Write some Java code first, then click ▶ Run.</div>';
    return;
  }

  if (btn) { btn.disabled = true; btn.textContent = '⏳ Compiling…'; }
  out.style.display = 'block';
  out.innerHTML = '<div class="java-out-label">OUTPUT</div><div class="java-out-info">⏳ Compiling and running…</div>';

  // Try services in order; first success wins
  const runners = [
    { name: 'Judge0',  fn: () => _judgeRun(code)   },
    { name: 'Wandbox', fn: () => _wandboxRun(code) },
  ];

  for (const runner of runners) {
    try {
      const result = await runner.fn();
      _showJavaResult(out, result);
      if (btn) { btn.disabled = false; btn.innerHTML = '▶ Run'; }
      return;
    } catch(e) {
      console.warn(`${runner.name} failed:`, e.message);
      // update status while we try the next one
      out.innerHTML = `<div class="java-out-label">OUTPUT</div><div class="java-out-info">⏳ Trying backup compiler…</div>`;
    }
  }

  // All services failed
  out.innerHTML = `<div class="java-out-label">ERROR</div><div class="java-out-err">⚠ All compiler services are currently unreachable. Check your internet connection and try again in a moment.</div>`;
  if (btn) { btn.disabled = false; btn.innerHTML = '▶ Run'; }
}

function renderJavaEditor(lesId) {
  if (!EDITOR_CODE[lesId]) return '';
  return `
    <div class="java-editor-wrap">
      <div class="java-editor-bar">
        <div class="java-editor-label">${javaLogo(18)} Java Playground</div>
        <div class="java-editor-actions">
          <button class="java-hint-btn" onclick="showHint('${lesId}')">💡 Hint</button>
          <button class="java-clear-btn" onclick="clearEditor('${lesId}')">✕ Clear</button>
          <button class="java-run-btn" id="javaRunBtn_${lesId}" onclick="runJavaCode('${lesId}')">▶ Run</button>
        </div>
      </div>
      <textarea id="javaEditor_${lesId}" spellcheck="false" autocomplete="off"></textarea>
      <div id="javaOut_${lesId}" style="display:none"></div>
    </div>`;
}

function renderTodoList(lesId) {
  const todos = LESSON_TODOS[lesId];
  if (!todos || !todos.length) return '';
  const d    = getData();
  const done = d.completedTodos[lesId] || [];
  const n    = done.length, total = todos.length;
  const allDone = n === total;

  const items = todos.map((task, i) => {
    const checked = done.includes(i);
    return `<div class="todo-item${checked ? ' done' : ''}" id="todoItem_${lesId}_${i}"
                  onclick="toggleTodo('${lesId}',${i})">
      <input type="checkbox" ${checked ? 'checked' : ''} onclick="event.stopPropagation();toggleTodo('${lesId}',${i})">
      <span>${escHtml(task)}</span>
    </div>`;
  }).join('');

  return `<div class="lesson-todo">
    <div class="lesson-todo-head">
      <span class="todo-hicon">📋</span> Practice Checklist
      <span class="todo-count" id="todoCount_${lesId}" style="color:${allDone ? 'var(--green)' : 'var(--text-3)'}">${n}/${total} done</span>
    </div>
    ${items}
  </div>`;
}

function toggleTodo(lesId, idx) {
  mutateData(data => {
    if (!data.completedTodos) data.completedTodos = {};
    if (!data.completedTodos[lesId]) data.completedTodos[lesId] = [];
    const arr = data.completedTodos[lesId];
    const pos = arr.indexOf(idx);
    if (pos === -1) arr.push(idx); else arr.splice(pos, 1);
  });
  const d    = getData();
  const done = d.completedTodos[lesId] || [];
  const todos = LESSON_TODOS[lesId] || [];
  // Update individual item
  const item = document.getElementById(`todoItem_${lesId}_${idx}`);
  if (item) {
    const checked = done.includes(idx);
    item.classList.toggle('done', checked);
    const cb = item.querySelector('input');
    if (cb) cb.checked = checked;
  }
  // Update count
  const countEl = document.getElementById(`todoCount_${lesId}`);
  if (countEl) {
    const n = done.length, total = todos.length;
    countEl.textContent = `${n}/${total} done`;
    countEl.style.color = n === total ? 'var(--green)' : 'var(--text-3)';
  }
}

function initCM() {
  if (S.view !== 'lesson') return;
  const course = COURSES[S.trackId];
  const mod    = course.modules_data[S.moduleIdx];
  const les    = (mod.lessons || [])[S.lessonIdx];
  if (!les || typeof CodeMirror === 'undefined') return;

  const lesId = les.id;
  const ta    = document.getElementById('javaEditor_' + lesId);
  if (!ta) return;

  ta.value = _editorCode[lesId] || '';

  _cm = CodeMirror.fromTextArea(ta, {
    mode:           'text/x-java',
    lineNumbers:    true,
    indentUnit:     4,
    tabSize:        4,
    indentWithTabs: false,
    lineWrapping:   false,
    autofocus:      false,
    extraKeys: {
      'Tab':        cm => cm.execCommand('insertSoftTab'),
      'Ctrl-Enter': () => runJavaCode(lesId),
      'Cmd-Enter':  () => runJavaCode(lesId),
    }
  });
  _cmLesId = lesId;
  _cm.on('change', cm => { _editorCode[lesId] = cm.getValue(); });
}

function doCompleteLesson(lessonId, xp) {
  const d = getData();
  const isNew = !d.completedLessons.includes(lessonId);
  const oldLevel = getLevelInfo(d.xp).level;

  mutateData(data => {
    if (!data.completedLessons.includes(lessonId)) {
      data.completedLessons.push(lessonId);
      data.xp += xp;
      const today = new Date().toISOString().slice(0, 10);
      if (!data.activityDates) data.activityDates = {};
      data.activityDates[today] = (data.activityDates[today] || 0) + 1;
    }
  });

  if (isNew) {
    const newLevel = getLevelInfo(getData().xp).level;
    launchConfetti();
    showLessonCompleteBanner(xp);
    showToast(`⚡ +${xp} XP earned!`, 'xp', 2500);
    if (newLevel > oldLevel) {
      const lvl = getLevelInfo(getData().xp);
      setTimeout(() => showToast(`🎉 Level Up! Level ${lvl.level} — ${lvl.title}!`, 'level', 4000), 900);
    }
  }

  render();

  if (isNew) {
    const course = COURSES[S.trackId];
    const mod    = course.modules_data[S.moduleIdx];
    const hasNext = S.lessonIdx < (mod.lessons || []).length - 1;
    if (hasNext) {
      setTimeout(() => { S.lessonIdx++; render(); }, 2000);
    }
  }
}

function launchConfetti() {
  const canvas   = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:955';
  canvas.width   = window.innerWidth;
  canvas.height  = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx    = canvas.getContext('2d');
  const COLORS = ['#f97316','#f59e0b','#22c55e','#60a5fa','#a78bfa','#f472b6','#fff','#fbbf24'];
  const cx     = canvas.width  * 0.5;
  const cy     = canvas.height * 0.38;
  const parts  = Array.from({length:200}, () => {
    const angle = Math.random() * Math.PI * 2;
    const spd   = 5 + Math.random() * 11;
    return {
      x: cx + (Math.random()-.5)*160, y: cy,
      vx: Math.cos(angle)*spd*(Math.random()<.5?1:-1)*.8,
      vy: -7 - Math.random()*9,
      sz: 5 + Math.random()*7,
      color: COLORS[Math.floor(Math.random()*COLORS.length)],
      rot: Math.random()*Math.PI*2,
      rotSpd: (Math.random()-.5)*.22,
      rect: Math.random() > .35,
    };
  });

  let t0 = null;
  (function frame(ts) {
    if (!t0) t0 = ts;
    const el = ts - t0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of parts) {
      p.vy += .3; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.rot += p.rotSpd;
      const alpha = el < 2600 ? 1 : 1-(el-2600)/900;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.rect) ctx.fillRect(-p.sz/2, -p.sz/4, p.sz, p.sz/2);
      else { ctx.beginPath(); ctx.arc(0,0,p.sz/2,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
    }
    if (el < 3500) requestAnimationFrame(frame); else canvas.remove();
  })(performance.now());
}

/* ════════════════════════════════════════════════════════════
   LESSON CONTENT  (Beginner track — all 32 lessons)
══════════════════════════════════════════════════════════════ */
const LESSON_CONTENT = {

/* ── Module 1: Getting Started ─────────────────────────────── */
'b-l1':[
  {t:'text',html:`<p>Java is a high-level, <strong>class-based, object-oriented</strong> programming language created by James Gosling at Sun Microsystems in 1995. It powers Android apps, enterprise back-ends, big-data pipelines, and much more.</p><p>The key idea is <strong>"Write Once, Run Anywhere" (WORA)</strong>. You compile source code (<code>.java</code>) into bytecode (<code>.class</code>), and the <strong>Java Virtual Machine (JVM)</strong> runs that bytecode on any platform — Windows, macOS, Linux, phones.</p>`},
  {t:'key',html:`<b>JVM (Java Virtual Machine)</b> — the runtime engine that executes Java bytecode. Every platform ships its own JVM, so the same bytecode runs everywhere without recompilation.`},
  {t:'code',label:'Basic program structure',lang:'Java',code:
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`},
  {t:'tip',html:`Java is consistently ranked in the <b>top 3 most-used languages</b> worldwide. It opens doors to Android development, Spring back-ends, big-data tools like Hadoop, and cloud services.`},
],

'b-l2':[
  {t:'text',html:`<p>Every Java program lives inside a <strong>class</strong>. The entry point is always the <code>main</code> method:</p><p><code>public static void main(String[] args)</code></p><ul><li><code>public</code> — accessible from anywhere</li><li><code>static</code> — belongs to the class, not an object</li><li><code>void</code> — returns nothing</li><li><code>String[] args</code> — command-line arguments (ignore for now)</li></ul>`},
  {t:'code',label:'Hello, World!',lang:'Java',code:
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`},
  {t:'text',html:`<p><code>System.out.println()</code> prints to the console followed by a newline. <code>System</code> is a built-in class, <code>out</code> is its output stream, and <code>println</code> is the print method.</p>`},
  {t:'warn',html:`<b>File name must match the class name exactly.</b> A class named <code>Main</code> must live in <code>Main.java</code>. Java is case-sensitive.`},
],

'b-l3':[
  {t:'text',html:`<p>A <strong>variable</strong> is a named container that holds data. Every Java variable has a type declared upfront:</p><ul><li><strong>Primitive types</strong> — store raw values (<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>…)</li><li><strong>Reference types</strong> — store a reference to an object (e.g. <code>String</code>)</li></ul>`},
  {t:'code',label:'Common data types',lang:'Java',code:
`int age        = 25;           // whole numbers
double price   = 9.99;         // decimals
boolean isJavaFun = true;
char grade     = 'A';          // single character
String name    = "Alice";      // text (reference type)
long population = 8_000_000_000L;
float pi       = 3.14f;`},
  {t:'key',html:`Type determines what values a variable can hold, how much memory it uses, and which operations are valid. Java is <b>statically typed</b> — types are checked at compile time.`},
  {t:'tip',html:`Use <code>camelCase</code> for variable names: <code>myAge</code>, <code>firstName</code>, <code>totalScore</code>. Constants are <code>ALL_CAPS</code> with underscores.`},
],

'b-l4':[
  {t:'text',html:`<p>Java gives you three ways to write to the console:</p><ul><li><code>System.out.println(x)</code> — prints then moves to the <strong>next line</strong></li><li><code>System.out.print(x)</code> — prints with <strong>no newline</strong></li><li><code>System.out.printf(fmt, args)</code> — <strong>formatted</strong> output</li></ul>`},
  {t:'code',label:'Print variations',lang:'Java',code:
`System.out.println("Line 1");
System.out.println("Line 2");

System.out.print("A");
System.out.print("B");
System.out.print("C");    // Output: ABC  (on one line)

String name = "Alice";
int score = 95;
System.out.printf("Name: %s, Score: %d%n", name, score);
// Output: Name: Alice, Score: 95`},
  {t:'key',html:`<b>Common printf specifiers:</b> <code>%s</code> string · <code>%d</code> integer · <code>%f</code> float · <code>%.2f</code> 2 decimal places · <code>%n</code> newline (platform-safe)`},
],

/* ── Module 2: Operators ────────────────────────────────────── */
'b-m2-l1':[
  {t:'text',html:`<p><strong>Arithmetic operators</strong> perform math on numeric values.</p>`},
  {t:'code',label:'Arithmetic operators',lang:'Java',code:
`int a = 10, b = 3;

System.out.println(a + b);   // 13  addition
System.out.println(a - b);   // 7   subtraction
System.out.println(a * b);   // 30  multiplication
System.out.println(a / b);   // 3   integer division (truncates!)
System.out.println(a % b);   // 1   modulo (remainder)

double x = 10.0 / 3;         // 3.333...  float division

int n = 5;
n++;   // 6  post-increment
n--;   // 5  post-decrement`},
  {t:'warn',html:`<b>Integer division truncates.</b> <code>10 / 3</code> gives <code>3</code>, not <code>3.33</code>. Cast one operand to <code>double</code> to get a decimal result: <code>(double)a / b</code>.`},
  {t:'key',html:`<b>Modulo (<code>%</code>)</b> returns the remainder. Use <code>n % 2 == 0</code> to check even numbers, or <code>i % size</code> to wrap an index around a fixed range.`},
],

'b-m2-l2':[
  {t:'text',html:`<p><strong>Comparison operators</strong> compare two values and always return a <code>boolean</code> — <code>true</code> or <code>false</code>. They're the foundation of all conditional logic.</p>`},
  {t:'code',label:'Comparison operators',lang:'Java',code:
`int a = 10, b = 20;

System.out.println(a == b);  // false  equal to
System.out.println(a != b);  // true   not equal
System.out.println(a <  b);  // true   less than
System.out.println(a >  b);  // false  greater than
System.out.println(a <= b);  // true   less than or equal
System.out.println(a >= b);  // false  greater than or equal`},
  {t:'warn',html:`<b>Never use <code>==</code> to compare Strings.</b> It compares memory addresses, not content. Use <code>name.equals("Alice")</code> instead.`},
],

'b-m2-l3':[
  {t:'text',html:`<p><strong>Logical operators</strong> combine boolean expressions:</p><ul><li><code>&&</code> (AND) — true only if <em>both</em> sides are true</li><li><code>||</code> (OR) — true if <em>at least one</em> side is true</li><li><code>!</code> (NOT) — flips a boolean</li></ul>`},
  {t:'code',label:'Logical operators',lang:'Java',code:
`int age = 20;
boolean hasID = true;

boolean canEnter  = age >= 18 && hasID;    // true
boolean needsHelp = age < 13 || age > 65;  // false
boolean isMinor   = !canEnter;             // false

// Short-circuit: && stops at first false
int x = 0;
boolean safe = x != 0 && (10 / x > 1);    // no division-by-zero!`},
  {t:'key',html:`<b>Short-circuit evaluation:</b> in <code>a && b</code>, if <code>a</code> is false, Java never evaluates <code>b</code>. Use this to guard against null checks or division by zero.`},
],

'b-m2-l4':[
  {t:'text',html:`<p><strong>Compound assignment operators</strong> apply an arithmetic operation and reassign in one step.</p>`},
  {t:'code',label:'Assignment operators',lang:'Java',code:
`int n = 10;

n += 5;   // n = n + 5  →  15
n -= 3;   // n = n - 3  →  12
n *= 2;   // n = n * 2  →  24
n /= 4;   // n = n / 4  →  6
n %= 4;   // n = n % 4  →  2

String s = "Hello";
s += ", World!";   // "Hello, World!"`},
  {t:'tip',html:`Compound operators also perform an implicit narrowing cast, which matters with <code>byte</code>/<code>short</code>. <code>b += 1</code> compiles; <code>b = b + 1</code> needs an explicit cast.`},
],

/* ── Module 3: Control Flow ─────────────────────────────────── */
'b-m3-l1':[
  {t:'text',html:`<p>An <code>if</code> statement executes a block only when its condition is <code>true</code>. The optional <code>else</code> runs when it's <code>false</code>.</p>`},
  {t:'code',label:'if / else',lang:'Java',code:
`int temperature = 30;

if (temperature > 25) {
    System.out.println("It's hot outside!");
} else {
    System.out.println("Enjoy the cool weather.");
}`},
  {t:'warn',html:`Always use curly braces <code>{ }</code> even for one-line bodies. Omitting them is a common bug source — the next statement you add won't be part of the <code>if</code>.`},
],

'b-m3-l2':[
  {t:'text',html:`<p>When you have more than two outcomes, chain conditions with <code>else if</code>. Java evaluates them top-to-bottom and executes the <em>first</em> matching block.</p>`},
  {t:'code',label:'else if chain',lang:'Java',code:
`int score = 78;
String grade;

if      (score >= 90) { grade = "A"; }
else if (score >= 80) { grade = "B"; }
else if (score >= 70) { grade = "C"; }
else if (score >= 60) { grade = "D"; }
else                  { grade = "F"; }

System.out.println("Grade: " + grade);  // Grade: C`},
  {t:'key',html:`Once a condition matches, all remaining <code>else if</code> / <code>else</code> blocks are <b>skipped</b>. Order conditions from most-specific to most-general.`},
],

'b-m3-l3':[
  {t:'text',html:`<p>A <code>switch</code> statement matches one variable against multiple constant cases. It's cleaner than a long <code>else if</code> chain when testing a single value for equality.</p>`},
  {t:'code',label:'switch statement',lang:'Java',code:
`int day = 3;
String name;

switch (day) {
    case 1: name = "Monday";    break;
    case 2: name = "Tuesday";   break;
    case 3: name = "Wednesday"; break;
    case 6:
    case 7: name = "Weekend!";  break;  // fall-through groups cases
    default: name = "Unknown";
}

System.out.println(name);  // Wednesday`},
  {t:'warn',html:`Don't forget <code>break</code>! Without it, execution <b>falls through</b> into the next case. Intentional fall-through (grouping cases) should always have a comment explaining it.`},
],

'b-m3-l4':[
  {t:'text',html:`<p>The <strong>ternary operator</strong> is a compact one-liner for a simple <code>if/else</code> that produces a value.</p><p>Syntax: <code>condition ? valueIfTrue : valueIfFalse</code></p>`},
  {t:'code',label:'Ternary operator',lang:'Java',code:
`int age = 20;

// Long form
String status;
if (age >= 18) { status = "Adult"; } else { status = "Minor"; }

// Ternary — same result, one line
String status2 = age >= 18 ? "Adult" : "Minor";

System.out.println(status2);  // Adult

// Inline in a print call
System.out.println("Fee: " + (age < 12 ? "Free" : "$10"));`},
  {t:'tip',html:`Use the ternary for simple value assignments. If the logic is nested or complex, a regular <code>if/else</code> is more readable. Don't sacrifice clarity for brevity.`},
],

/* ── Module 4: Loops ────────────────────────────────────────── */
'b-m4-l1':[
  {t:'text',html:`<p>A <code>for</code> loop repeats a block a known number of times. Its header has three parts: <strong>init</strong>, <strong>condition</strong>, <strong>update</strong>.</p>`},
  {t:'code',label:'for loop',lang:'Java',code:
`// Classic for loop
for (int i = 0; i < 5; i++) {
    System.out.print(i + " ");   // 0 1 2 3 4
}

// Counting down by 2
for (int i = 10; i > 0; i -= 2) {
    System.out.print(i + " ");   // 10 8 6 4 2
}

// Enhanced for-each (use when index isn't needed)
int[] nums = {3, 1, 4, 1, 5};
for (int n : nums) {
    System.out.print(n + " ");   // 3 1 4 1 5
}`},
  {t:'key',html:`The loop variable (<code>i</code>) is scoped to the loop body. Use the <b>for-each</b> form when you only need element values — it's shorter and less error-prone than an index loop.`},
],

'b-m4-l2':[
  {t:'text',html:`<p>A <code>while</code> loop runs as long as its condition is <code>true</code>. Use it when the number of iterations isn't known in advance.</p>`},
  {t:'code',label:'while loop',lang:'Java',code:
`int count = 0;

while (count < 5) {
    System.out.println("Count: " + count);
    count++;
}
// Count: 0  Count: 1  Count: 2  Count: 3  Count: 4

// Sum until we reach 100
int sum = 0, n = 1;
while (sum < 100) {
    sum += n;
    n++;
}
System.out.println("Reached 100 at n = " + (n - 1));`},
  {t:'warn',html:`Ensure the condition eventually becomes <code>false</code>, or you'll have an <b>infinite loop</b>. Always double-check that the variable in the condition changes inside the loop body.`},
],

'b-m4-l3':[
  {t:'text',html:`<p>A <code>do-while</code> loop executes its body <strong>at least once</strong> because the condition is checked <em>after</em> each iteration.</p>`},
  {t:'code',label:'do-while loop',lang:'Java',code:
`int n = 0;

do {
    System.out.println("Runs: " + n);
    n++;
} while (n < 3);
// Runs: 0  Runs: 1  Runs: 2

// Body runs even when condition starts false
int x = 10;
do {
    System.out.println("Still runs once! x = " + x);
} while (x < 5);
// Still runs once! x = 10`},
  {t:'tip',html:`<code>do-while</code> is ideal for <b>menu-driven programs</b>: show the menu at least once, execute the choice, then ask if the user wants to continue.`},
],

'b-m4-l4':[
  {t:'text',html:`<p><code>break</code> immediately exits the enclosing loop or <code>switch</code>. <code>continue</code> skips the rest of the current iteration and jumps to the next.</p>`},
  {t:'code',label:'break and continue',lang:'Java',code:
`// break — exit early
for (int i = 0; i < 10; i++) {
    if (i == 5) break;
    System.out.print(i + " ");   // 0 1 2 3 4
}

// continue — skip iteration
for (int i = 0; i < 10; i++) {
    if (i % 2 == 0) continue;    // skip evens
    System.out.print(i + " ");   // 1 3 5 7 9
}

// Labeled break — exits the outer loop
outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) break outer;
        System.out.print(i + "," + j + " ");
    }
}`},
  {t:'key',html:`A <b>labeled break</b> (<code>break label;</code>) exits a named outer loop, not just the innermost one. Define the label on the outer <code>for</code>: <code>outer: for (...)</code>.`},
],

/* ── Module 5: Methods ──────────────────────────────────────── */
'b-m5-l1':[
  {t:'text',html:`<p>A <strong>method</strong> is a named, reusable block of code. Instead of duplicating logic, write it once and call it whenever needed.</p><p>Structure: <code>modifier returnType name() { body }</code></p>`},
  {t:'code',label:'Defining and calling a method',lang:'Java',code:
`public class Main {

    static void greet() {                     // method definition
        System.out.println("Hello from a method!");
    }

    public static void main(String[] args) {
        greet();                               // call it
        greet();                               // call again — reuse!
    }
}`},
  {t:'key',html:`Methods inside the same class as <code>main</code> must be declared <code>static</code> to be called directly from <code>main</code>. You'll learn why once you study objects.`},
],

'b-m5-l2':[
  {t:'text',html:`<p><strong>Parameters</strong> are variables declared in the method signature. <strong>Arguments</strong> are the actual values you pass when calling. Parameters let a method work with different data each call.</p>`},
  {t:'code',label:'Parameters and arguments',lang:'Java',code:
`static void greetUser(String name, int age) {
    System.out.println("Hi " + name + ", you are " + age + "!");
}

static void repeat(String text, int times) {
    for (int i = 0; i < times; i++) {
        System.out.println(text);
    }
}

public static void main(String[] args) {
    greetUser("Alice", 25);   // Hi Alice, you are 25!
    greetUser("Bob",   30);   // Hi Bob, you are 30!
    repeat("Java!", 3);       // Java!  Java!  Java!
}`},
  {t:'tip',html:`Java passes primitives <b>by value</b> — a copy is made. Modifying the parameter inside the method does not affect the original variable in the caller.`},
],

'b-m5-l3':[
  {t:'text',html:`<p>A method can send a value back to its caller with the <code>return</code> statement. Declare the return type before the method name; use <code>void</code> when nothing is returned.</p>`},
  {t:'code',label:'Return values',lang:'Java',code:
`static int add(int a, int b) {
    return a + b;
}

static double circleArea(double r) {
    return Math.PI * r * r;
}

static boolean isEven(int n) {
    return n % 2 == 0;
}

public static void main(String[] args) {
    int sum       = add(3, 7);           // 10
    double area   = circleArea(5.0);
    boolean even  = isEven(4);           // true

    System.out.println(sum);
    System.out.printf("Area: %.2f%n", area);
    System.out.println(even);
}`},
  {t:'key',html:`Once <code>return</code> executes, the method <b>exits immediately</b>. Any code placed after a <code>return</code> in the same branch is unreachable and causes a compile error.`},
],

'b-m5-l4':[
  {t:'text',html:`<p><strong>Method overloading</strong> lets you define multiple methods with the <em>same name</em> but different parameter lists. Java picks the right version at compile time based on the arguments you pass.</p>`},
  {t:'code',label:'Overloaded methods',lang:'Java',code:
`static int    add(int a, int b)          { return a + b; }
static double add(double a, double b)    { return a + b; }
static int    add(int a, int b, int c)   { return a + b + c; }

public static void main(String[] args) {
    System.out.println(add(2, 3));          // 5    → int version
    System.out.println(add(2.5, 3.5));      // 6.0  → double version
    System.out.println(add(1, 2, 3));       // 6    → 3-param version
}`},
  {t:'tip',html:`You cannot overload by changing <b>only the return type</b>. The parameter list (types and/or count) must differ. Overloading is resolved at compile time, not runtime.`},
],

/* ── Module 6: Arrays ───────────────────────────────────────── */
'b-m6-l1':[
  {t:'text',html:`<p>An <strong>array</strong> is a fixed-size, ordered container holding multiple values of the <em>same type</em>. Once created, its size cannot change.</p>`},
  {t:'code',label:'Creating arrays',lang:'Java',code:
`// Declare and allocate (defaults: 0, false, or null)
int[] scores = new int[5];           // [0, 0, 0, 0, 0]

// Initializer list
String[] days = {"Mon","Tue","Wed","Thu","Fri"};

// Declare first, allocate later
double[] prices;
prices = new double[3];

System.out.println(days.length);     // 5  (field, not a method)

// 2D array
int[][] grid = new int[3][4];        // 3 rows × 4 columns`},
  {t:'key',html:`<code>array.length</code> is a <b>field</b> — no parentheses. Compare with <code>String.length()</code> which is a method. Easy to mix up!`},
],

'b-m6-l2':[
  {t:'text',html:`<p>Array elements are accessed by a <strong>zero-based index</strong>. The first element is at index <code>0</code>, the last at index <code>length - 1</code>.</p>`},
  {t:'code',label:'Accessing elements',lang:'Java',code:
`String[] fruits = {"Apple", "Banana", "Cherry"};

System.out.println(fruits[0]);              // Apple
System.out.println(fruits[2]);              // Cherry

fruits[1] = "Blueberry";                    // overwrite
System.out.println(fruits[1]);              // Blueberry

// Safe last element
System.out.println(fruits[fruits.length - 1]);  // Cherry

// Copy
int[] orig = {1, 2, 3};
int[] copy = Arrays.copyOf(orig, orig.length);`},
  {t:'warn',html:`Accessing an out-of-bounds index throws <b>ArrayIndexOutOfBoundsException</b> at runtime. Always stay within <code>0</code> to <code>length - 1</code>.`},
],

'b-m6-l3':[
  {t:'text',html:`<p>Loops are the standard way to process every array element. Use a classic <code>for</code> loop when you need the index; use <strong>for-each</strong> when you only need values.</p>`},
  {t:'code',label:'Iterating arrays',lang:'Java',code:
`int[] nums = {10, 20, 30, 40, 50};

// Classic — index available
for (int i = 0; i < nums.length; i++) {
    System.out.println("Index " + i + " → " + nums[i]);
}

// For-each — cleaner
for (int n : nums) {
    System.out.print(n + " ");   // 10 20 30 40 50
}

// Sum
int total = 0;
for (int n : nums) total += n;
System.out.println("Sum: " + total);   // 150

// Max
int max = nums[0];
for (int n : nums) if (n > max) max = n;
System.out.println("Max: " + max);     // 50`},
  {t:'tip',html:`<code>Arrays.sort(arr)</code> sorts in place. <code>Arrays.toString(arr)</code> returns a readable string like <code>[10, 20, 30]</code> — great for quick debugging.`},
],

'b-m6-l4':[
  {t:'text',html:`<p>A <strong>2D array</strong> is an array of arrays — perfect for grids and tables. Access elements with two indices: <code>[row][col]</code>.</p>`},
  {t:'code',label:'2D arrays',lang:'Java',code:
`// 3×3 tic-tac-toe board
char[][] board = {
    {'X','O','X'},
    {'O','X','O'},
    {'X','O','X'}
};

System.out.println(board[0][2]);   // X  (row 0, col 2)

// Traverse with nested loops
for (int r = 0; r < board.length; r++) {
    for (int c = 0; c < board[r].length; c++) {
        System.out.print(board[r][c] + " ");
    }
    System.out.println();
}
// X O X
// O X O
// X O X`},
  {t:'key',html:`<code>arr.length</code> = number of rows. <code>arr[0].length</code> = number of columns in row 0. In <b>jagged arrays</b>, rows can have different lengths — always use <code>arr[r].length</code> in the inner loop.`},
],

/* ── Module 7: Scanner ──────────────────────────────────────── */
'b-m7-l1':[
  {t:'text',html:`<p>The <code>Scanner</code> class (in <code>java.util</code>) lets your program read keyboard input. You must <strong>import</strong> it before using it.</p>`},
  {t:'code',label:'Importing and creating a Scanner',lang:'Java',code:
`import java.util.Scanner;   // at the very top of the file

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.nextLine();

        System.out.println("Hello, " + name + "!");

        sc.close();   // release the resource when done
    }
}`},
  {t:'key',html:`Create <b>one</b> <code>Scanner</code> for <code>System.in</code> and reuse it throughout the program. Creating multiple scanners for the same stream can cause unpredictable behavior.`},
],

'b-m7-l2':[
  {t:'text',html:`<p>Use <code>nextLine()</code> to read an entire line including spaces. Use <code>next()</code> to read one word (stops at whitespace).</p>`},
  {t:'code',label:'Reading Strings',lang:'Java',code:
`Scanner sc = new Scanner(System.in);

System.out.print("First name: ");
String first = sc.next();        // reads one word

System.out.print("Full name: ");
sc.nextLine();                   // consume leftover newline
String full  = sc.nextLine();    // reads whole line

System.out.println("First: " + first);
System.out.println("Full:  " + full);`},
  {t:'warn',html:`After <code>nextInt()</code> or <code>nextDouble()</code>, a newline stays in the buffer. Call <code>sc.nextLine()</code> once to consume it <b>before</b> the next <code>nextLine()</code> call, or you'll get an empty string.`},
],

'b-m7-l3':[
  {t:'text',html:`<p><code>Scanner</code> has dedicated methods for reading numbers: <code>nextInt()</code>, <code>nextDouble()</code>, <code>nextLong()</code>, and more.</p>`},
  {t:'code',label:'Reading numbers',lang:'Java',code:
`Scanner sc = new Scanner(System.in);

System.out.print("Enter an integer: ");
int age = sc.nextInt();

System.out.print("Enter a decimal: ");
double price = sc.nextDouble();

System.out.printf("Age: %d, Price: %.2f%n", age, price);

// Peek before reading to avoid InputMismatchException
if (sc.hasNextInt()) {
    int bonus = sc.nextInt();
}

sc.close();`},
  {t:'tip',html:`<code>sc.hasNextInt()</code> returns <code>true</code> if the next token can be parsed as an <code>int</code>. Use the family of <code>hasNext*()</code> methods to <b>validate before reading</b>.`},
],

'b-m7-l4':[
  {t:'text',html:`<p>Real programs must handle bad input gracefully. Combine <code>hasNext*()</code> checks with a loop to keep prompting until the user enters valid data.</p>`},
  {t:'code',label:'Input validation loop',lang:'Java',code:
`Scanner sc = new Scanner(System.in);
int age = -1;

while (age < 0 || age > 120) {
    System.out.print("Enter a valid age (0-120): ");

    if (sc.hasNextInt()) {
        age = sc.nextInt();
        if (age < 0 || age > 120)
            System.out.println("Out of range. Try again.");
    } else {
        System.out.println("Not a number! Try again.");
        sc.next();   // discard the invalid token
    }
}

System.out.println("Your age: " + age);
sc.close();`},
  {t:'key',html:`The pattern: <b>loop → prompt → hasNextType? → read → range check → error msg</b>. This guards against both type mismatches and out-of-range values in one clean loop.`},
],

/* ── Module 8: Basic OOP ────────────────────────────────────── */
'b-m8-l1':[
  {t:'text',html:`<p><strong>Object-Oriented Programming (OOP)</strong> organizes code around <em>objects</em> — bundles of data (<em>fields</em>) and behavior (<em>methods</em>). A <strong>class</strong> is the blueprint; an <strong>object</strong> is an instance built from it.</p>`},
  {t:'code',label:'Classes and objects',lang:'Java',code:
`class Dog {
    String name;
    String breed;
    int    age;

    void bark() {
        System.out.println(name + " says: Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d1 = new Dog();
        d1.name = "Rex"; d1.breed = "Lab"; d1.age = 3;
        d1.bark();             // Rex says: Woof!

        Dog d2 = new Dog();    // independent object
        d2.name = "Bella";
        d2.bark();             // Bella says: Woof!
    }
}`},
  {t:'key',html:`Each <code>new Dog()</code> creates a completely <b>independent object</b> with its own copy of the fields. Changing <code>d1.name</code> has zero effect on <code>d2.name</code>.`},
],

'b-m8-l2':[
  {t:'text',html:`<p>A <strong>constructor</strong> is a special method called when an object is created with <code>new</code>. It shares the class name and has no return type. Use it to initialize fields immediately.</p>`},
  {t:'code',label:'Constructors',lang:'Java',code:
`class Dog {
    String name;
    int    age;

    Dog(String name, int age) {   // constructor
        this.name = name;
        this.age  = age;
    }

    void describe() {
        System.out.println(name + " is " + age + " years old.");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog rex   = new Dog("Rex",   3);
        Dog bella = new Dog("Bella", 5);

        rex.describe();    // Rex is 3 years old.
        bella.describe();  // Bella is 5 years old.
    }
}`},
  {t:'tip',html:`If you write no constructor, Java provides a <b>free no-arg constructor</b>. The moment you write your own, the default disappears — add it back explicitly if still needed.`},
],

'b-m8-l3':[
  {t:'text',html:`<p><strong>Instance variables</strong> hold each object's unique state. <strong>Instance methods</strong> operate on that state. Every object gets its own copy of instance variables; methods are shared but always act on the calling object's data.</p>`},
  {t:'code',label:'Instance variables and methods',lang:'Java',code:
`class BankAccount {
    String owner;
    double balance;

    BankAccount(String owner, double initial) {
        this.owner   = owner;
        this.balance = initial;
    }

    void deposit(double amount)  { if (amount > 0) balance += amount; }
    void withdraw(double amount) { if (amount > 0 && amount <= balance) balance -= amount; }

    void printBalance() {
        System.out.printf("%s: $%.2f%n", owner, balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount a1 = new BankAccount("Alice", 1000.00);
        BankAccount a2 = new BankAccount("Bob",    500.00);

        a1.deposit(250);
        a2.withdraw(100);

        a1.printBalance();   // Alice: $1250.00
        a2.printBalance();   // Bob: $400.00
    }
}`},
  {t:'key',html:`Instance methods have direct access to all instance variables of the same object — no need to pass them as parameters. This is the core advantage of bundling data and behavior together.`},
],

'b-m8-l4':[
  {t:'text',html:`<p><code>this</code> refers to the <em>current object</em> — the specific instance a method was called on. It's most useful when a parameter <strong>shadows</strong> an instance variable of the same name.</p>`},
  {t:'code',label:'The this keyword',lang:'Java',code:
`class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;   // this.x = field, x = parameter
        this.y = y;
    }

    Point() {
        this(0, 0);   // delegate to Point(int, int)
    }

    void moveTo(int x, int y) {
        this.x = x;
        this.y = y;
    }

    void print() {
        System.out.println("(" + x + ", " + y + ")");
    }
}

public class Main {
    public static void main(String[] args) {
        Point p1 = new Point(3, 4);
        Point p2 = new Point();      // (0, 0)

        p1.print();   // (3, 4)
        p2.print();   // (0, 0)
        p1.moveTo(10, 20);
        p1.print();   // (10, 20)
    }
}`},
  {t:'key',html:`<code>this()</code> for constructor chaining must be the <b>first statement</b> in the constructor body. It lets you reuse initialization logic without code duplication.`},
],

/* ══════════════════════════════════════════════════════════════
   INTERMEDIATE TRACK — all 32 lessons
══════════════════════════════════════════════════════════════ */

/* ── Module 1: Inheritance & Polymorphism ───────────────────── */
'i-l1':[
  {t:'text',html:`<p><strong>Inheritance</strong> lets a subclass acquire all non-private fields and methods from a superclass using the <code>extends</code> keyword. This creates an <strong>IS-A</strong> relationship — a <code>Dog</code> IS-A <code>Animal</code> and automatically gets the parent's <code>public</code> and <code>protected</code> members.</p>`},
  {t:'code',label:'Extending a class',lang:'Java',code:
`class Animal {
    String name;
    void eat() { System.out.println(name + " is eating."); }
}
class Dog extends Animal {
    void bark() { System.out.println(name + " says: Woof!"); }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.name = "Rex";
        d.eat();   // inherited from Animal
        d.bark();  // Dog's own method
    }
}`},
  {t:'key',html:`Subclasses inherit <b>public</b> and <b>protected</b> members. <b>Private</b> members exist in the parent but cannot be accessed directly — use getters/setters.`},
  {t:'tip',html:`Java supports <b>single inheritance</b> — a class can <code>extend</code> exactly one other class. Use interfaces (next module) for multiple-type hierarchies.`},
],

'i-l2':[
  {t:'text',html:`<p><strong>Method overriding</strong> lets a subclass provide its own implementation of an inherited method. The signature (name + parameters) must match exactly. Always add <code>@Override</code> — the compiler will catch typos for you.</p>`},
  {t:'code',label:'Overriding a method',lang:'Java',code:
`class Animal {
    void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof!"); }
}
class Cat extends Animal {
    @Override
    void speak() { System.out.println("Meow!"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.speak();  // Woof!
        a = new Cat();
        a.speak();  // Meow!
    }
}`},
  {t:'key',html:`<code>@Override</code> is optional but strongly recommended. Without it, a typo like <code>Speak()</code> silently creates a <em>new</em> method instead of overriding.`},
  {t:'warn',html:`You cannot override a method declared <code>final</code> in the parent. Static methods are <em>hidden</em> (not overridden) and resolved at compile time.`},
],

'i-l3':[
  {t:'text',html:`<p><strong>Polymorphism</strong> means a parent-type variable can hold any child-type object. The correct overridden method is chosen at <strong>runtime</strong> based on the actual object type — this is called <em>dynamic dispatch</em>.</p>`},
  {t:'code',label:'Polymorphism in action',lang:'Java',code:
`class Animal {
    String name;
    Animal(String n) { name = n; }
    void speak() { System.out.println(name + ": ..."); }
}
class Dog extends Animal {
    Dog(String n) { super(n); }
    @Override void speak() { System.out.println(name + ": Woof!"); }
}
class Cat extends Animal {
    Cat(String n) { super(n); }
    @Override void speak() { System.out.println(name + ": Meow!"); }
}
public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Dog("Rex"), new Cat("Luna"), new Dog("Buddy") };
        for (Animal a : zoo) a.speak();
    }
}`},
  {t:'key',html:`The reference type (<code>Animal</code>) determines what methods you can <em>call</em>. The object type (<code>Dog</code>, <code>Cat</code>) determines which version <em>runs</em> at runtime.`},
  {t:'tip',html:`Polymorphism lets you add new animal types without changing the iteration code — a hallmark of the <b>Open/Closed Principle</b>.`},
],

'i-m1-l4':[
  {t:'text',html:`<p><code>super</code> gives a child access to its parent:</p><ul><li><code>super(args)</code> — calls the parent's constructor (must be <em>first statement</em> in child constructor)</li><li><code>super.method()</code> — calls the parent's version of an overridden method</li></ul>`},
  {t:'code',label:'Using super',lang:'Java',code:
`class Vehicle {
    String brand; int year;
    Vehicle(String brand, int year) { this.brand=brand; this.year=year; }
    void describe() { System.out.println(brand + " (" + year + ")"); }
}
class Car extends Vehicle {
    int doors;
    Car(String brand, int year, int doors) {
        super(brand, year);  // parent constructor first
        this.doors = doors;
    }
    @Override void describe() {
        super.describe();    // parent's version
        System.out.println("  Doors: " + doors);
    }
}
public class Main {
    public static void main(String[] args) {
        new Car("Toyota", 2023, 4).describe();
    }
}`},
  {t:'key',html:`<code>super()</code> must be the <b>very first statement</b> in a child constructor. Java implicitly inserts <code>super()</code> if omitted — but only if the parent has a no-arg constructor.`},
],

/* ── Module 2: Interfaces & Abstract Classes ─────────────────── */
'i-m2-l1':[
  {t:'text',html:`<p>An <strong>abstract class</strong> cannot be instantiated directly. It serves as a template: it may contain <em>abstract methods</em> (no body — subclasses must implement) and <em>concrete methods</em> (full body — inherited as-is).</p>`},
  {t:'code',label:'Abstract class',lang:'Java',code:
`abstract class Shape {
    String color;
    Shape(String color) { this.color = color; }
    abstract double area();   // must be implemented by subclasses
    void printInfo() {
        System.out.printf("%s %s area=%.2f%n",
            color, getClass().getSimpleName(), area());
    }
}
class Circle extends Shape {
    double r;
    Circle(String color, double r) { super(color); this.r=r; }
    @Override double area() { return Math.PI * r * r; }
}
class Rect extends Shape {
    double w, h;
    Rect(String color, double w, double h) { super(color); this.w=w; this.h=h; }
    @Override double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle("Red",5), new Rect("Blue",4,6) };
        for (Shape s : shapes) s.printInfo();
    }
}`},
  {t:'key',html:`If a concrete subclass doesn't implement all abstract methods, it must also be declared <code>abstract</code>.`},
  {t:'tip',html:`Use an abstract class when subclasses share common <b>state</b> (fields) or common method <b>implementations</b>. For behavior-only contracts, prefer an interface.`},
],

'i-m2-l2':[
  {t:'text',html:`<p>An <strong>interface</strong> is a pure contract — a list of method signatures a class must implement. Use the <code>implements</code> keyword. All methods are implicitly <code>public abstract</code>; Java 8+ also allows <code>default</code> (with body) and <code>static</code> methods.</p>`},
  {t:'code',label:'Interface basics',lang:'Java',code:
`interface Drawable {
    void draw();   // implicitly public abstract
    default String getType() { return "Drawable"; }  // Java 8+
}
class Circle implements Drawable {
    @Override public void draw() { System.out.println("Drawing circle."); }
}
class Square implements Drawable {
    @Override public void draw()        { System.out.println("Drawing square."); }
    @Override public String getType()   { return "Square"; }
}
public class Main {
    public static void main(String[] args) {
        Drawable[] shapes = { new Circle(), new Square() };
        for (Drawable d : shapes) {
            d.draw();
            System.out.println("  Type: " + d.getType());
        }
    }
}`},
  {t:'key',html:`Interfaces <b>cannot have instance fields</b> (only <code>public static final</code> constants). They define behavior, not state.`},
],

'i-m2-l3':[
  {t:'text',html:`<p>A Java class can <code>implement</code> <strong>multiple interfaces</strong> separated by commas — the language's solution to single-class inheritance. This lets one class take on many different roles.</p>`},
  {t:'code',label:'Multiple interfaces',lang:'Java',code:
`interface Flyable  { void fly();  }
interface Swimmable { void swim(); }
interface Walkable  { void walk(); }

class Duck implements Flyable, Swimmable, Walkable {
    @Override public void fly()  { System.out.println("Duck flying!"); }
    @Override public void swim() { System.out.println("Duck swimming!"); }
    @Override public void walk() { System.out.println("Duck walking!"); }
}
public class Main {
    public static void main(String[] args) {
        Duck duck = new Duck();
        Flyable  f = duck;
        Swimmable s = duck;
        f.fly();
        s.swim();
        duck.walk();
    }
}`},
  {t:'warn',html:`If two interfaces declare a <code>default</code> method with the same signature, the implementing class <b>must override it</b> to resolve the conflict — otherwise it's a compile error.`},
],

'i-m2-l4':[
  {t:'text',html:`<p>Choose between interface and abstract class based on what you need to share:</p><ul><li><strong>Interface</strong> — contract only, no shared state; or when a class must play multiple roles</li><li><strong>Abstract class</strong> — shared fields and/or partial implementations for a family of related types</li></ul><p>A class can extend <em>one</em> abstract class but implement <em>unlimited</em> interfaces.</p>`},
  {t:'code',label:'Interface vs Abstract class',lang:'Java',code:
`interface Printable  { void print(); }
interface Exportable { void export(String format); }

abstract class Document {
    String title;
    Document(String title) { this.title = title; }
    abstract String content();
    void show() { System.out.println("=== " + title + " ===\n" + content()); }
}

class Report extends Document implements Printable, Exportable {
    String body;
    Report(String t, String b) { super(t); this.body=b; }
    @Override String content()           { return body; }
    @Override public void print()        { show(); }
    @Override public void export(String f) { System.out.println("Exporting as " + f); }
}
public class Main {
    public static void main(String[] args) {
        Report r = new Report("Q1 Report","Revenue up 12%");
        r.print();
        r.export("PDF");
    }
}`},
  {t:'key',html:`<b>Rule of thumb:</b> interfaces for <em>roles/capabilities</em> (Runnable, Comparable). Abstract classes for <em>partial implementations</em> shared by a family of related types.`},
],

/* ── Module 3: Exception Handling ────────────────────────────── */
'i-m3-l1':[
  {t:'text',html:`<p>Exception handling isolates risky code. The <code>try</code> block runs code that might fail; <code>catch</code> handles specific error types; <code>finally</code> always runs regardless — ideal for cleanup (closing files, releasing resources).</p>`},
  {t:'code',label:'try / catch / finally',lang:'Java',code:
`public class Main {
    public static void main(String[] args) {
        try {
            int[] arr = new int[3];
            arr[10] = 5;   // throws ArrayIndexOutOfBoundsException
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array error: " + e.getMessage());
        } finally {
            System.out.println("Cleanup always runs.");
        }

        // Multiple catch blocks
        try {
            String s = null;
            s.length();    // NullPointerException
        } catch (NullPointerException e) {
            System.out.println("Null error caught.");
        } catch (Exception e) {
            System.out.println("General: " + e.getMessage());
        }
    }
}`},
  {t:'key',html:`<code>finally</code> always executes — even when a <code>return</code> is inside the <code>try</code> or <code>catch</code>. Use it to release file handles, DB connections, or locks.`},
  {t:'tip',html:`Catch the <b>most specific exception type first</b>. Placing <code>Exception</code> before specific types would hide them — Java matches the first compatible catch block.`},
],

'i-m3-l2':[
  {t:'text',html:`<p>Java exceptions fall into two families:</p><ul><li><strong>Checked</strong> — extend <code>Exception</code>; must be caught or declared with <code>throws</code>. E.g. <code>IOException</code>, <code>SQLException</code>.</li><li><strong>Unchecked</strong> (RuntimeException) — optional to handle. E.g. <code>NullPointerException</code>, <code>ArithmeticException</code>.</li></ul><p><code>Error</code> (e.g., <code>OutOfMemoryError</code>) is separate — almost never catch these.</p>`},
  {t:'code',label:'Checked vs unchecked',lang:'Java',code:
`import java.io.*;

public class Main {
    // Checked — caller MUST handle or declare throws
    static String readFile(String path) throws IOException {
        if (path.isEmpty()) throw new IOException("Empty path");
        return "file content";
    }

    // Unchecked — no forced handling
    static int divide(int a, int b) {
        return a / b;    // ArithmeticException if b==0
    }

    public static void main(String[] args) {
        try {
            System.out.println(readFile("data.txt"));
        } catch (IOException e) {
            System.out.println("IO error: " + e.getMessage());
        }

        System.out.println(divide(10, 2));
        try {
            divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Math error: " + e.getMessage());
        }
    }
}`},
  {t:'key',html:`<b>Errors</b> (OutOfMemoryError, StackOverflowError) extend <code>Error</code>. They signal JVM-level failures — don't catch them in normal application code.`},
],

'i-m3-l3':[
  {t:'text',html:`<p>Use <code>throw</code> to manually trigger an exception — signaling invalid states or inputs from your methods. Use <code>throws</code> in a method signature to declare that a checked exception may propagate to the caller.</p>`},
  {t:'code',label:'Throwing exceptions',lang:'Java',code:
`public class Main {
    static void setAge(int age) {
        if (age < 0 || age > 150)
            throw new IllegalArgumentException("Invalid age: " + age);
        System.out.println("Age set: " + age);
    }

    static void requireNonNull(Object o, String name) {
        if (o == null) throw new NullPointerException(name + " is null");
    }

    static String config(String key) throws Exception {
        if (key == null) throw new Exception("Key cannot be null");
        return "value-" + key;
    }

    public static void main(String[] args) {
        setAge(25);
        try { setAge(-5); } catch (IllegalArgumentException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        try {
            System.out.println(config("host"));
        } catch (Exception e) { System.out.println(e.getMessage()); }
    }
}`},
  {t:'key',html:`<code>throw</code> fires the exception immediately. <code>throws</code> in the method signature is a <em>declaration</em> — it warns callers what checked exceptions they must handle.`},
],

'i-m3-l4':[
  {t:'text',html:`<p>Create domain-specific exceptions by extending <code>Exception</code> (checked) or <code>RuntimeException</code> (unchecked). Custom exceptions make your API expressive — callers know exactly what can go wrong and can extract domain-specific details.</p>`},
  {t:'code',label:'Custom exception class',lang:'Java',code:
`class InsufficientFundsException extends Exception {
    private final double shortfall;
    InsufficientFundsException(double shortfall) {
        super(String.format("Need $%.2f more", shortfall));
        this.shortfall = shortfall;
    }
    double getShortfall() { return shortfall; }
}

class Account {
    private double balance;
    Account(double b) { this.balance = b; }
    void withdraw(double amt) throws InsufficientFundsException {
        if (amt > balance) throw new InsufficientFundsException(amt - balance);
        balance -= amt;
        System.out.printf("Withdrew $%.2f. Balance: $%.2f%n", amt, balance);
    }
}

public class Main {
    public static void main(String[] args) throws InsufficientFundsException {
        Account acc = new Account(100);
        acc.withdraw(40);
        try {
            acc.withdraw(80);
        } catch (InsufficientFundsException e) {
            System.out.println(e.getMessage());
            System.out.printf("Short by: $%.2f%n", e.getShortfall());
        }
    }
}`},
  {t:'tip',html:`Provide a <b>message constructor</b> (calls <code>super(msg)</code>) and a <b>cause constructor</b> (calls <code>super(msg, cause)</code>) so stack traces chain correctly when wrapping lower-level exceptions.`},
],

/* ── Module 4: Collections ───────────────────────────────────── */
'i-m4-l1':[
  {t:'text',html:`<p><code>ArrayList</code> is a resizable array — it grows automatically. You don't need to know the size upfront. Use a type parameter for compile-time safety: <code>ArrayList&lt;String&gt;</code>.</p>`},
  {t:'code',label:'ArrayList basics',lang:'Java',code:
`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        names.add("Charlie");
        names.add(1, "Dave");   // insert at index 1

        System.out.println(names);           // [Alice, Dave, Bob, Charlie]
        System.out.println(names.get(0));    // Alice
        System.out.println(names.size());    // 4

        names.remove("Bob");
        names.set(0, "Ana");
        System.out.println(names.contains("Dave")); // true
        System.out.println(names);
    }
}`},
  {t:'key',html:`<code>ArrayList</code> is ordered, allows duplicates, and gives O(1) index access. Insertions/removals in the middle are O(n) because elements shift.`},
  {t:'tip',html:`Prefer <code>List&lt;String&gt; list = new ArrayList&lt;&gt;()</code> — programming to the <code>List</code> interface makes it easy to swap the implementation later.`},
],

'i-m4-l2':[
  {t:'text',html:`<p><code>HashMap</code> stores <strong>key–value pairs</strong>. Keys are unique — adding the same key again overwrites the value. Both <code>get</code> and <code>put</code> average O(1) time.</p>`},
  {t:'code',label:'HashMap basics',lang:'Java',code:
`import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap<String,Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob",   82);
        scores.put("Charlie", 91);
        scores.put("Alice", 98);   // updates Alice

        System.out.println(scores.get("Alice"));             // 98
        System.out.println(scores.getOrDefault("Dave", 0)); // 0
        System.out.println(scores.containsKey("Bob"));      // true
        System.out.println(scores.size());                   // 3
        scores.remove("Bob");
        System.out.println(scores);
    }
}`},
  {t:'key',html:`<code>HashMap</code> does <b>not guarantee iteration order</b>. Use <code>LinkedHashMap</code> (insertion order) or <code>TreeMap</code> (sorted order) when ordering matters.`},
],

'i-m4-l3':[
  {t:'text',html:`<p>All Java collections implement <code>Iterable</code>, so for-each works on all of them. For maps, iterate <code>entrySet()</code> to access both key and value at once.</p>`},
  {t:'code',label:'Iterating collections',lang:'Java',code:
`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>(Arrays.asList("Apple","Banana","Cherry"));

        for (String f : fruits) System.out.println(f);

        for (int i = 0; i < fruits.size(); i++)
            System.out.println(i + ": " + fruits.get(i));

        Map<String,Integer> pop = new HashMap<>();
        pop.put("NYC", 8_336_817);
        pop.put("LA",  3_898_747);

        for (Map.Entry<String,Integer> e : pop.entrySet())
            System.out.println(e.getKey() + " -> " + e.getValue());

        System.out.println("Keys:   " + pop.keySet());
        System.out.println("Values: " + pop.values());
    }
}`},
  {t:'warn',html:`Never <b>add or remove elements while iterating</b> with for-each — you'll get <code>ConcurrentModificationException</code>. Use an <code>Iterator</code> and call <code>iterator.remove()</code> instead.`},
],

'i-m4-l4':[
  {t:'text',html:`<p><strong>HashSet</strong> — unique elements only; duplicates silently ignored; O(1) add/contains/remove; no guaranteed order.<br><strong>LinkedList</strong> — doubly-linked; O(1) add/remove at both ends; O(n) random access; implements both <code>List</code> and <code>Deque</code>.</p>`},
  {t:'code',label:'HashSet and LinkedList',lang:'Java',code:
`import java.util.*;

public class Main {
    public static void main(String[] args) {
        // HashSet: unique elements
        Set<String> tags = new HashSet<>();
        tags.add("java");  tags.add("oop");  tags.add("java"); // duplicate ignored
        System.out.println(tags.size());          // 2
        System.out.println(tags.contains("oop")); // true

        // LinkedList as a deque/queue
        LinkedList<String> queue = new LinkedList<>();
        queue.addLast("task1");
        queue.addLast("task2");
        queue.addFirst("urgent");
        System.out.println(queue.removeFirst()); // urgent
        System.out.println(queue);              // [task1, task2]
    }
}`},
  {t:'tip',html:`Use <code>HashSet</code> for fast membership tests. Use <code>LinkedList</code> as a queue (FIFO: <code>addLast</code>/<code>removeFirst</code>) or deque (add/remove from both ends).`},
],

/* ── Module 5: Generics ──────────────────────────────────────── */
'i-m5-l1':[
  {t:'text',html:`<p><strong>Generics</strong> let you write type-safe, reusable code using <em>type parameters</em> as placeholders. Declare them in angle brackets: <code>class Box&lt;T&gt;</code>. The caller substitutes a real type: <code>Box&lt;String&gt;</code>.</p>`},
  {t:'code',label:'Generic class',lang:'Java',code:
`class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get()       { return value; }
    void set(T v) { value = v; }
    @Override public String toString() { return "Box[" + value + "]"; }
}
public class Main {
    public static void main(String[] args) {
        Box<String>  strBox = new Box<>("Hello");
        Box<Integer> intBox = new Box<>(42);
        Box<Double>  dblBox = new Box<>(3.14);
        System.out.println(strBox);
        System.out.println(intBox.get());
        dblBox.set(2.718);
        System.out.println(dblBox);
    }
}`},
  {t:'key',html:`Java uses <b>type erasure</b> — the type parameter is replaced by <code>Object</code> at runtime. At compile time the compiler inserts type checks and casts. <code>Box&lt;String&gt;</code> and <code>Box&lt;Integer&gt;</code> are the same class at runtime.`},
],

'i-m5-l2':[
  {t:'text',html:`<p>A <strong>generic method</strong> declares its type parameter <em>before the return type</em>. This lets a single method work with any type without requiring the whole class to be generic.</p>`},
  {t:'code',label:'Generic methods',lang:'Java',code:
`public class Main {
    static <T> void printArray(T[] arr) {
        System.out.print("[");
        for (int i=0; i<arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length-1) System.out.print(", ");
        }
        System.out.println("]");
    }

    static <T> T firstNonNull(T a, T b) {
        return a != null ? a : b;
    }

    public static void main(String[] args) {
        printArray(new Integer[]{1,2,3});
        printArray(new String[]{"a","b","c"});
        System.out.println(firstNonNull(null, "default"));
        System.out.println(firstNonNull("hello", "world"));
    }
}`},
  {t:'tip',html:`Java infers the type parameter from the argument, so explicit syntax like <code>Main.&lt;String&gt;firstNonNull(null,"x")</code> is rarely needed — just call the method normally.`},
],

'i-m5-l3':[
  {t:'text',html:`<p><strong>Bounded type parameters</strong> restrict which types <code>T</code> can be. <code>&lt;T extends Number&gt;</code> means T must be Number or a subclass (Integer, Double, …). This lets you call methods of the bound type on T.</p>`},
  {t:'code',label:'Bounded type parameters',lang:'Java',code:
`public class Main {
    static <T extends Number> double sum(T[] arr) {
        double total = 0;
        for (T t : arr) total += t.doubleValue();
        return total;
    }

    static <T extends Comparable<T>> T max(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        System.out.println(sum(new Integer[]{3,7,2,9,1}));  // 22.0
        System.out.println(sum(new Double[]{1.5,2.5,3.5})); // 7.5
        System.out.println(max(10, 25));                     // 25
        System.out.println(max("apple","mango"));            // mango
    }
}`},
  {t:'key',html:`Multiple bounds are possible: <code>&lt;T extends Comparable&lt;T&gt; &amp; Serializable&gt;</code>. Only the first bound can be a class; the rest must be interfaces.`},
],

'i-m5-l4':[
  {t:'text',html:`<p>A <strong>wildcard</strong> (<code>?</code>) represents an unknown type in generics:</p><ul><li><code>List&lt;?&gt;</code> — any type</li><li><code>List&lt;? extends Number&gt;</code> — Number or subtype (upper-bounded, read-safe)</li><li><code>List&lt;? super Integer&gt;</code> — Integer or supertype (lower-bounded, write-safe)</li></ul>`},
  {t:'code',label:'Wildcards',lang:'Java',code:
`import java.util.*;

public class Main {
    static void printList(List<?> list) {
        for (Object o : list) System.out.print(o + " ");
        System.out.println();
    }

    static double sumNumbers(List<? extends Number> list) {
        double s = 0;
        for (Number n : list) s += n.doubleValue();
        return s;
    }

    public static void main(String[] args) {
        printList(Arrays.asList(1, 2, 3));
        printList(Arrays.asList("a", "b", "c"));
        System.out.println(sumNumbers(Arrays.asList(1, 2, 3)));      // 6.0
        System.out.println(sumNumbers(Arrays.asList(1.1, 2.2, 3.3)));// 6.6
    }
}`},
  {t:'tip',html:`<b>PECS</b> — Producer Extends, Consumer Super. When a collection <em>produces</em> values you read → <code>? extends T</code>. When it <em>consumes</em> values you write → <code>? super T</code>.`},
],

/* ── Module 6: File I/O ──────────────────────────────────────── */
'i-m6-l1':[
  {t:'text',html:`<p>Wrap a <code>File</code> object in a <code>Scanner</code> to read a text file line by line. <code>FileNotFoundException</code> is checked, so you must handle it. Use try-with-resources to close the Scanner automatically.</p>`},
  {t:'code',label:'Reading with Scanner',lang:'Java',code:
`import java.io.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // try-with-resources: Scanner closes automatically
        try (Scanner sc = new Scanner(new File("notes.txt"))) {
            int line = 1;
            while (sc.hasNextLine()) {
                System.out.println(line++ + ": " + sc.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("File not found: " + e.getMessage());
        }
    }
}`},
  {t:'key',html:`<b>Try-with-resources</b> <code>try (Scanner sc = new Scanner(file)) { ... }</code> automatically closes the Scanner when the block exits — even if an exception occurs.`},
  {t:'tip',html:`Use <code>sc.hasNextLine()</code> before each <code>sc.nextLine()</code> call to avoid <code>NoSuchElementException</code> at end of file.`},
],

'i-m6-l2':[
  {t:'text',html:`<p><code>PrintWriter</code> writes formatted text to a file. Its API mirrors <code>System.out</code>: <code>println()</code>, <code>print()</code>, <code>printf()</code>. Always close or flush to save buffered data to disk.</p>`},
  {t:'code',label:'Writing with PrintWriter',lang:'Java',code:
`import java.io.*;

public class Main {
    public static void main(String[] args) {
        // Overwrite mode
        try (PrintWriter pw = new PrintWriter(new FileWriter("out.txt"))) {
            pw.println("Line 1: Hello from Java!");
            pw.printf("Pi is %.4f%n", Math.PI);
            System.out.println("File written.");
        } catch (IOException e) { System.out.println(e.getMessage()); }

        // Append mode
        try (PrintWriter pw = new PrintWriter(new FileWriter("out.txt", true))) {
            pw.println("Appended line!");
        } catch (IOException e) { System.out.println(e.getMessage()); }
    }
}`},
  {t:'warn',html:`Without <code>true</code> as the second argument to <code>FileWriter</code>, the file is <b>overwritten</b> every time. Pass <code>true</code> to append instead.`},
],

'i-m6-l3':[
  {t:'text',html:`<p>The <code>File</code> class represents a file-system path. It lets you inspect metadata and perform file-system operations, but it doesn't read or write content — use Scanner/PrintWriter/BufferedReader for that.</p>`},
  {t:'code',label:'The File class',lang:'Java',code:
`import java.io.File;

public class Main {
    public static void main(String[] args) {
        File f = new File("data.txt");
        System.out.println("Exists:    " + f.exists());
        System.out.println("Is file:   " + f.isFile());
        System.out.println("Is dir:    " + f.isDirectory());
        System.out.println("Name:      " + f.getName());
        System.out.println("Path:      " + f.getAbsolutePath());

        File dir = new File(".");
        String[] items = dir.list();
        if (items != null)
            for (String item : items) System.out.println("  " + item);
    }
}`},
  {t:'tip',html:`<code>file.mkdirs()</code> creates the directory and all missing parent directories. <code>file.delete()</code> deletes a file or empty directory (non-empty directories need recursive deletion).`},
],

'i-m6-l4':[
  {t:'text',html:`<p><code>BufferedReader</code> and <code>BufferedWriter</code> wrap other readers/writers and use an in-memory buffer, reading/writing in large chunks. This dramatically reduces the number of expensive disk I/O calls.</p>`},
  {t:'code',label:'BufferedReader & BufferedWriter',lang:'Java',code:
`import java.io.*;

public class Main {
    public static void main(String[] args) {
        // Write
        try (BufferedWriter bw = new BufferedWriter(new FileWriter("buf.txt"))) {
            bw.write("Line 1");
            bw.newLine();
            bw.write("Line 2");
            bw.newLine();
        } catch (IOException e) { System.out.println(e.getMessage()); }

        // Read
        try (BufferedReader br = new BufferedReader(new FileReader("buf.txt"))) {
            String line;
            while ((line = br.readLine()) != null)
                System.out.println("> " + line);
        } catch (IOException e) { System.out.println(e.getMessage()); }
    }
}`},
  {t:'key',html:`<code>readLine()</code> returns <code>null</code> at end-of-file (not an exception). Always check for null in the loop: <code>while ((line = br.readLine()) != null)</code>.`},
],

/* ── Module 7: Enums ─────────────────────────────────────────── */
'i-m7-l1':[
  {t:'text',html:`<p>An <strong>enum</strong> is a special class with a fixed set of named constants. Use enums instead of <code>int</code> or <code>String</code> constants when representing a closed set of values — seasons, status codes, card suits, etc.</p>`},
  {t:'code',label:'Basic enums',lang:'Java',code:
`public class Main {
    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }
    enum Season { SPRING, SUMMER, AUTUMN, WINTER }

    public static void main(String[] args) {
        Day today = Day.WEDNESDAY;
        System.out.println(today);        // WEDNESDAY
        System.out.println(today.name()); // WEDNESDAY

        if (today == Day.SATURDAY || today == Day.SUNDAY)
            System.out.println("Weekend!");
        else
            System.out.println("Weekday.");

        System.out.println("Season: " + Season.SUMMER);
    }
}`},
  {t:'key',html:`Enum constants are <b>public static final</b> singletons. Compare them with <code>==</code> — there is exactly one instance per constant.`},
],

'i-m7-l2':[
  {t:'text',html:`<p>Enums can have <strong>fields, constructors, and methods</strong> — just like regular classes. This is useful for attaching data to each constant (display names, codes, rates, etc.).</p>`},
  {t:'code',label:'Enum with fields and methods',lang:'Java',code:
`public class Main {
    enum Currency {
        USD("US Dollar", 1.0),
        EUR("Euro",      1.08),
        GBP("Pound",     1.27);

        private final String displayName;
        private final double rateToUSD;
        Currency(String name, double rate) { this.displayName=name; this.rateToUSD=rate; }
        double toUSD(double amount) { return amount * rateToUSD; }
        @Override public String toString() { return displayName; }
    }

    public static void main(String[] args) {
        double euros = 100;
        for (Currency c : Currency.values())
            System.out.printf("%.0f %s = $%.2f%n", euros, c, c.toUSD(euros));
    }
}`},
  {t:'tip',html:`<code>EnumName.values()</code> returns an array of all constants in declaration order. <code>EnumName.valueOf("EUR")</code> parses a String back to a constant.`},
],

'i-m7-l3':[
  {t:'text',html:`<p>Using an enum in a <code>switch</code> is cleaner and more type-safe than switching on an <code>int</code>. Java 14+ enhanced switch expressions make this even more compact and exhaustive.</p>`},
  {t:'code',label:'Enums in switch',lang:'Java',code:
`public class Main {
    enum Status { PENDING, ACTIVE, SUSPENDED, CLOSED }

    static String message(Status s) {
        return switch (s) {
            case PENDING   -> "Awaiting approval";
            case ACTIVE    -> "Account is active";
            case SUSPENDED -> "Account suspended";
            case CLOSED    -> "Account closed";
        };
    }

    public static void main(String[] args) {
        for (Status st : Status.values())
            System.out.println(st + ": " + message(st));
    }
}`},
  {t:'key',html:`Enhanced switch on an enum can <b>omit the default</b> if all constants are handled. The compiler enforces completeness and will warn when you add a new constant later.`},
],

'i-m7-l4':[
  {t:'text',html:`<p>Each enum constant has two built-in properties:</p><ul><li><code>ordinal()</code> — zero-based position in declaration order</li><li><code>name()</code> — the constant's name as a String</li></ul><p>Use <code>values()</code> to iterate all constants, <code>valueOf(str)</code> to parse a string to a constant.</p>`},
  {t:'code',label:'Ordinal and values',lang:'Java',code:
`public class Main {
    enum Level { BRONZE, SILVER, GOLD, PLATINUM }

    public static void main(String[] args) {
        for (Level lvl : Level.values())
            System.out.printf("%-10s ordinal=%d%n", lvl, lvl.ordinal());

        Level target = Level.valueOf("GOLD");
        System.out.println("Parsed: " + target + " (#" + (target.ordinal()+1) + ")");

        Level[] levels = Level.values();
        System.out.println("Next after SILVER: " + levels[Level.SILVER.ordinal() + 1]);
    }
}`},
  {t:'warn',html:`<b>Don't persist ordinals</b> to databases or files — if you reorder constants later, stored numbers become wrong. Persist the <code>name()</code> string or a dedicated code field.`},
],

/* ── Module 8: Recursion ─────────────────────────────────────── */
'i-m8-l1':[
  {t:'text',html:`<p><strong>Recursion</strong> is when a method calls itself. Every correct recursive function needs:</p><ol><li><strong>Base case</strong> — returns directly without recursing (stops the chain)</li><li><strong>Recursive case</strong> — reduces the problem and calls itself with a smaller input</li></ol><p>Without a base case, the call stack overflows and Java throws <code>StackOverflowError</code>.</p>`},
  {t:'code',label:'Recursive countdown',lang:'Java',code:
`public class Main {
    static void countdown(int n) {
        if (n <= 0) { System.out.println("Go!"); return; }  // base
        System.out.println(n + "...");
        countdown(n - 1);  // recursive: smaller input
    }

    static int sumTo(int n) {
        if (n <= 0) return 0;       // base
        return n + sumTo(n - 1);    // recursive
    }

    public static void main(String[] args) {
        countdown(5);
        System.out.println("Sum 1-10 = " + sumTo(10));  // 55
    }
}`},
  {t:'key',html:`Think recursively: <em>assume the method already works for n-1</em>, then figure out how to solve n using that result. This mental model makes recursive solutions easy to write.`},
  {t:'tip',html:`Trace small inputs (n=3 or 4) on paper, drawing each call and return. Seeing the call stack visually builds the intuition needed to write and debug recursive code.`},
],

'i-m8-l2':[
  {t:'text',html:`<p>Two classic recursive algorithms:</p><ul><li><strong>Factorial</strong>: <code>n! = n × (n-1)!</code>, base: <code>0! = 1</code></li><li><strong>Fibonacci</strong>: <code>fib(n) = fib(n-1) + fib(n-2)</code>, base: <code>fib(0)=0, fib(1)=1</code></li></ul>`},
  {t:'code',label:'Factorial and Fibonacci',lang:'Java',code:
`public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    static int fibonacci(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;
        return fibonacci(n-1) + fibonacci(n-2);
    }

    public static void main(String[] args) {
        for (int i=0; i<=10; i++)
            System.out.printf("%2d! = %d%n", i, factorial(i));

        System.out.print("Fib: ");
        for (int i=0; i<=10; i++) System.out.print(fibonacci(i) + " ");
        System.out.println();
    }
}`},
  {t:'warn',html:`Naive recursive Fibonacci is <b>exponentially slow</b> — <code>fib(40)</code> makes over a billion calls due to repeated subproblems. Use memoization (cache results in an array) for large inputs.`},
],

'i-m8-l3':[
  {t:'text',html:`<p>Recursion shines on divide-and-conquer problems. Common patterns: process one element + recurse on the rest; split the input in half each call (binary search, merge sort).</p>`},
  {t:'code',label:'Recursive array problems',lang:'Java',code:
`public class Main {
    static int sum(int[] a, int i) {
        if (i == a.length) return 0;
        return a[i] + sum(a, i+1);
    }

    static int binSearch(int[] a, int lo, int hi, int target) {
        if (lo > hi) return -1;
        int mid = (lo+hi)/2;
        if (a[mid] == target) return mid;
        return a[mid] < target
            ? binSearch(a, mid+1, hi, target)
            : binSearch(a, lo, mid-1, target);
    }

    static String reverse(String s) {
        if (s.length() <= 1) return s;
        return reverse(s.substring(1)) + s.charAt(0);
    }

    public static void main(String[] args) {
        int[] nums = {2,5,8,12,16,23,38,56};
        System.out.println("Sum: " + sum(nums, 0));
        System.out.println("Index of 23: " + binSearch(nums,0,nums.length-1,23));
        System.out.println(reverse("JavaSense"));
    }
}`},
  {t:'tip',html:`Binary search halves the search space each call, giving <b>O(log n)</b> time. For 1,024 elements it takes at most 10 comparisons vs. 1,024 for linear search.`},
],

'i-m8-l4':[
  {t:'text',html:`<p>Each method call uses stack memory. If recursion is too deep or never reaches a base case, Java throws <code>StackOverflowError</code>. Strategies to avoid it:</p><ul><li>Always ensure a base case is reachable</li><li>Make sure each call moves toward the base case</li><li>Convert deep recursion to an iterative loop using an explicit stack (<code>Deque</code>)</li></ul>`},
  {t:'code',label:'Safe recursion patterns',lang:'Java',code:
`import java.util.*;

public class Main {
    // Accumulator-based pattern (tail-recursive style)
    static long factTail(int n, long acc) {
        if (n <= 1) return acc;
        return factTail(n-1, acc * n);
    }

    // Iterative alternative — no stack risk
    static long factIter(int n) {
        long r = 1;
        for (int i=2; i<=n; i++) r *= i;
        return r;
    }

    // Iterative DFS using explicit Deque
    static void countDown(int n) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i=n; i>=1; i--) stack.push(i);
        while (!stack.isEmpty()) System.out.print(stack.pop() + " ");
        System.out.println("Go!");
    }

    public static void main(String[] args) {
        System.out.println(factTail(10, 1));
        System.out.println(factIter(10));
        countDown(5);
    }
}`},
  {t:'key',html:`Java does <b>not</b> optimize tail calls. For inputs too large for the stack, convert the algorithm to use an explicit <code>Deque</code> as an iterative stack.`},
],

/* ══════════════════════════════════════════════════════════════
   PROFESSIONAL TRACK — all 32 lessons
══════════════════════════════════════════════════════════════ */

/* ── Module 1: Design Patterns ──────────────────────────────── */
'p-l1':[
  {t:'text',html:`<p>The <strong>Singleton</strong> pattern ensures a class has exactly one instance and provides a global access point to it. A private constructor prevents external instantiation; a static method returns the single shared instance.</p>`},
  {t:'code',label:'Singleton pattern',lang:'Java',code:
`public class Singleton {
    private static Singleton instance;

    private Singleton() { System.out.println("Singleton created."); }

    public static Singleton getInstance() {
        if (instance == null) instance = new Singleton();  // lazy init
        return instance;
    }

    public void doWork() { System.out.println("Doing work..."); }
}

class Main {
    public static void main(String[] args) {
        Singleton a = Singleton.getInstance();
        Singleton b = Singleton.getInstance();
        a.doWork();
        System.out.println("Same instance? " + (a == b));  // true
    }
}`},
  {t:'warn',html:`This basic Singleton is <b>not thread-safe</b>. Two threads can both see <code>instance == null</code> and create two instances. Use an enum Singleton or double-checked locking with <code>volatile</code> in multi-threaded code.`},
  {t:'tip',html:`Simplest thread-safe Singleton: <code>enum Singleton { INSTANCE; }</code>. The JVM guarantees one instance, thread-safety, and serialization safety.`},
],

'p-l2':[
  {t:'text',html:`<p>The <strong>Factory</strong> pattern delegates object creation to a factory method, hiding instantiation from the caller. The caller asks for a product; the factory decides which concrete class to instantiate.</p><p>This decouples "use" from "create" — adding new types requires only a factory change.</p>`},
  {t:'code',label:'Factory pattern',lang:'Java',code:
`abstract class Shape {
    abstract double area();
    abstract String name();
    @Override public String toString() {
        return String.format("%s(area=%.2f)", name(), area());
    }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r=r; }
    @Override double area() { return Math.PI * r * r; }
    @Override String name() { return "Circle"; }
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w=w; this.h=h; }
    @Override double area() { return w * h; }
    @Override String name() { return "Rectangle"; }
}
class ShapeFactory {
    static Shape create(String type, double... p) {
        return switch (type.toLowerCase()) {
            case "circle"    -> new Circle(p[0]);
            case "rectangle" -> new Rect(p[0], p[1]);
            default -> throw new IllegalArgumentException("Unknown: " + type);
        };
    }
}
class Main {
    public static void main(String[] args) {
        System.out.println(ShapeFactory.create("circle", 5.0));
        System.out.println(ShapeFactory.create("rectangle", 4.0, 6.0));
    }
}`},
  {t:'key',html:`The caller never writes <code>new Circle()</code> directly. Adding a <code>Triangle</code> only changes the factory — all calling code stays the same (Open/Closed Principle).`},
],

'p-l3':[
  {t:'text',html:`<p>The <strong>Observer</strong> pattern defines a one-to-many dependency: when a <em>Subject</em> changes state, all registered <em>Observers</em> are notified automatically via a callback method.</p><p>This decouples the subject from its dependants — it doesn't know or care who is listening.</p>`},
  {t:'code',label:'Observer pattern',lang:'Java',code:
`import java.util.*;

interface Observer { void update(String event, Object data); }

class EventBus {
    private List<Observer> listeners = new ArrayList<>();
    void subscribe(Observer o)   { listeners.add(o); }
    void unsubscribe(Observer o) { listeners.remove(o); }
    void publish(String event, Object data) {
        for (Observer o : listeners) o.update(event, data);
    }
}

class Logger    implements Observer {
    @Override public void update(String e, Object d) { System.out.println("[LOG]  " + e + ": " + d); }
}
class Dashboard implements Observer {
    @Override public void update(String e, Object d) { System.out.println("[DASH] Refreshing for " + e); }
}

class Main {
    public static void main(String[] args) {
        EventBus bus = new EventBus();
        bus.subscribe(new Logger());
        bus.subscribe(new Dashboard());
        bus.publish("UserLogin",   "alice@example.com");
        bus.publish("OrderPlaced", "order#1024");
    }
}`},
  {t:'key',html:`Adding a new observer (e.g., <code>EmailNotifier</code>) requires zero changes to the <code>EventBus</code> — just subscribe the new observer. The subject stays closed for modification.`},
],

'p-m1-l4':[
  {t:'text',html:`<p>The <strong>Builder</strong> pattern constructs a complex object step-by-step using chained methods, ending with <code>build()</code>. It solves the "telescoping constructor" anti-pattern — avoiding many constructor overloads for different optional parameter combinations.</p>`},
  {t:'code',label:'Builder pattern',lang:'Java',code:
`class Pizza {
    private final String size, crust;
    private final boolean cheese, pepperoni;
    private Pizza(Builder b) { size=b.size; crust=b.crust; cheese=b.cheese; pepperoni=b.pepperoni; }
    @Override public String toString() {
        return size + " pizza, " + crust + " crust" +
               (cheese ? ", cheese" : "") + (pepperoni ? ", pepperoni" : "");
    }
    static class Builder {
        private String size="Medium", crust="thin";
        private boolean cheese, pepperoni;
        Builder size(String s)   { size=s;         return this; }
        Builder crust(String c)  { crust=c;        return this; }
        Builder cheese()         { cheese=true;    return this; }
        Builder pepperoni()      { pepperoni=true; return this; }
        Pizza   build()          { return new Pizza(this); }
    }
}
class Main {
    public static void main(String[] args) {
        Pizza p1 = new Pizza.Builder().size("Large").crust("thick").cheese().pepperoni().build();
        Pizza p2 = new Pizza.Builder().size("Small").build();
        System.out.println(p1);
        System.out.println(p2);
    }
}`},
  {t:'key',html:`Each builder method returns <code>this</code>, enabling method chaining. The <code>Pizza</code> constructor is <code>private</code> — only the <code>Builder</code> can instantiate it, ensuring a fully configured object.`},
],

/* ── Module 2: Multithreading & Concurrency ──────────────────── */
'p-m2-l1':[
  {t:'text',html:`<p>A <strong>thread</strong> is an independent path of execution. Two ways to create threads in Java:</p><ol><li>Extend <code>Thread</code> and override <code>run()</code></li><li>Implement <code>Runnable</code> and pass it to a <code>Thread</code> (preferred)</li></ol><p>Always call <code>start()</code> — not <code>run()</code> — to launch in a new thread.</p>`},
  {t:'code',label:'Creating threads',lang:'Java',code:
`public class Main {
    static class MyThread extends Thread {
        @Override public void run() {
            System.out.println("Thread A: " + getName());
        }
    }

    public static void main(String[] args) throws InterruptedException {
        MyThread t1 = new MyThread();
        t1.start();   // new thread — DON'T call run()

        Thread t2 = new Thread(() ->
            System.out.println("Thread B: " + Thread.currentThread().getName()));
        t2.start();

        t1.join();  // wait for t1
        t2.join();  // wait for t2
        System.out.println("Main done.");
    }
}`},
  {t:'warn',html:`Calling <code>run()</code> directly executes the code on the <b>current thread</b> — no new thread is created. Always use <code>start()</code>.`},
  {t:'key',html:`<code>thread.join()</code> makes the calling thread wait until the target thread finishes. Without it, the main thread may print "done" before the child threads complete.`},
],

'p-m2-l2':[
  {t:'text',html:`<p><code>Runnable</code> models a task with no return value (<code>void run()</code>). <code>Callable&lt;V&gt;</code> models a task that <em>returns a value</em> (<code>V call() throws Exception</code>). Use <code>Future&lt;V&gt;</code> to retrieve the result.</p>`},
  {t:'code',label:'Runnable and Callable',lang:'Java',code:
`import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService exec = Executors.newFixedThreadPool(2);

        // Runnable: no return
        Future<?> f1 = exec.submit(() ->
            System.out.println("Runnable task done."));

        // Callable: returns a value
        Future<Integer> f2 = exec.submit(() -> {
            Thread.sleep(50);
            return 42 + 8;
        });

        f1.get();
        System.out.println("Result: " + f2.get());  // 50

        exec.shutdown();
    }
}`},
  {t:'key',html:`<code>future.get()</code> blocks the calling thread until the task completes. Use <code>future.get(timeout, unit)</code> to avoid blocking forever. It throws checked exceptions — wrap in try-catch.`},
],

'p-m2-l3':[
  {t:'text',html:`<p>When multiple threads access <em>shared mutable state</em>, race conditions produce wrong results. The <code>synchronized</code> keyword ensures only <strong>one thread at a time</strong> executes the marked block or method.</p>`},
  {t:'code',label:'synchronized keyword',lang:'Java',code:
`public class Main {
    static class Counter {
        private int count = 0;
        synchronized void increment() { count++; }
        synchronized int  get()       { return count; }
    }

    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Thread t1 = new Thread(() -> { for (int i=0; i<1000; i++) c.increment(); });
        Thread t2 = new Thread(() -> { for (int i=0; i<1000; i++) c.increment(); });
        t1.start(); t2.start();
        t1.join();  t2.join();
        System.out.println("Count: " + c.get());  // 2000 (always correct)
    }
}`},
  {t:'key',html:`<code>synchronized</code> acquires the object's intrinsic lock. Any other thread entering a <code>synchronized</code> block on the <em>same object</em> will block until the first thread exits.`},
  {t:'warn',html:`Overusing <code>synchronized</code> causes contention and hurts performance. Use <code>AtomicInteger</code> for simple counters — it's lock-free and faster.`},
],

'p-m2-l4':[
  {t:'text',html:`<p><code>ExecutorService</code> manages a thread pool — reusing threads across tasks, which is far more efficient than creating a new thread per task. Submit tasks with <code>submit()</code>; retrieve results with <code>Future.get()</code>.</p>`},
  {t:'code',label:'ExecutorService thread pool',lang:'Java',code:
`import java.util.concurrent.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        List<Future<String>> futures = new ArrayList<>();

        for (int i = 1; i <= 5; i++) {
            final int id = i;
            futures.add(pool.submit(() -> {
                Thread.sleep(50);
                return "Task " + id + " by " + Thread.currentThread().getName();
            }));
        }

        for (Future<String> f : futures)
            System.out.println(f.get());

        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("All done.");
    }
}`},
  {t:'key',html:`Always call <code>shutdown()</code> to release thread pool resources. Without it, the JVM may not exit because non-daemon threads keep running.`},
],

/* ── Module 3: Streams & Lambdas ─────────────────────────────── */
'p-m3-l1':[
  {t:'text',html:`<p>A <strong>lambda expression</strong> is a concise anonymous function that provides the body of a <em>functional interface</em> (an interface with exactly one abstract method). It replaces boilerplate anonymous class syntax.</p><p>Syntax: <code>(params) -> expression</code> or <code>(params) -> { statements; }</code></p>`},
  {t:'code',label:'Lambda expressions',lang:'Java',code:
`import java.util.*;

public class Main {
    @FunctionalInterface interface Greeter { String greet(String name); }

    public static void main(String[] args) {
        Runnable r = () -> System.out.println("Hello from lambda!");
        new Thread(r).start();

        Greeter formal = name -> "Good day, " + name + ".";
        Greeter casual = name -> "Hey " + name + "!";
        System.out.println(formal.greet("Alice"));
        System.out.println(casual.greet("Bob"));

        List<String> names = new ArrayList<>(Arrays.asList("Charlie","Alice","Bob"));
        names.sort((a, b) -> a.compareTo(b));
        System.out.println(names);
    }
}`},
  {t:'key',html:`A lambda provides the implementation of a functional interface's single abstract method. The compiler infers the target type from context — which interface the lambda needs to satisfy.`},
],

'p-m3-l2':[
  {t:'text',html:`<p>The <strong>Stream API</strong> processes collections declaratively as a pipeline: a source → zero or more lazy <em>intermediate</em> operations (filter, map, sorted) → one <em>terminal</em> operation (collect, forEach, count) that triggers execution.</p>`},
  {t:'code',label:'Stream API basics',lang:'Java',code:
`import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(5,3,8,1,9,2,7,4,6);

        List<Integer> result = numbers.stream()
            .filter(n -> n > 4)
            .sorted()
            .collect(Collectors.toList());
        System.out.println(result);  // [5, 6, 7, 8, 9]

        long evenCount = numbers.stream()
            .filter(n -> n % 2 == 0)
            .count();
        System.out.println("Even count: " + evenCount);

        numbers.stream()
            .map(n -> n * 2)
            .forEach(System.out::println);
    }
}`},
  {t:'key',html:`Intermediate operations are <b>lazy</b> — they do no work until a terminal operation is encountered. Elements are processed one-by-one through the entire pipeline.`},
],

'p-m3-l3':[
  {t:'text',html:`<p>Three core stream operations:</p><ul><li><code>filter(predicate)</code> — keeps elements matching the condition</li><li><code>map(function)</code> — transforms each element into a new value</li><li><code>reduce(identity, accumulator)</code> — combines all elements into one result</li></ul>`},
  {t:'code',label:'filter, map & reduce',lang:'Java',code:
`import java.util.*;
import java.util.stream.*;

public class Main {
    record Person(String name, int age) {}

    public static void main(String[] args) {
        List<Person> people = List.of(
            new Person("Alice",30), new Person("Bob",17),
            new Person("Carol",25), new Person("Dave",16)
        );

        List<String> adultNames = people.stream()
            .filter(p -> p.age() >= 18)
            .map(Person::name)
            .sorted()
            .collect(Collectors.toList());
        System.out.println(adultNames);  // [Alice, Carol]

        int totalAge = people.stream()
            .map(Person::age)
            .reduce(0, Integer::sum);
        System.out.println("Total age: " + totalAge);

        OptionalDouble avg = people.stream()
            .mapToInt(Person::age).average();
        System.out.println("Avg: " + avg.orElse(0));
    }
}`},
  {t:'tip',html:`Prefer <code>mapToInt()</code>/<code>mapToDouble()</code> for numeric streams — they give you <code>sum()</code>, <code>average()</code>, <code>min()</code>, and <code>max()</code> without boxing overhead.`},
],

'p-m3-l4':[
  {t:'text',html:`<p><code>Collectors</code> is the factory for common terminal collectors:</p><ul><li><code>toList()</code> — gather into a list</li><li><code>joining(delimiter)</code> — concatenate strings</li><li><code>groupingBy(fn)</code> — group elements by a key</li><li><code>counting()</code> — count elements per group</li></ul>`},
  {t:'code',label:'Collectors',lang:'Java',code:
`import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("apple","banana","avocado","cherry","apricot","blueberry");

        String csv = words.stream().collect(Collectors.joining(", "));
        System.out.println(csv);

        Map<Character,List<String>> byLetter = words.stream()
            .collect(Collectors.groupingBy(w -> w.charAt(0)));
        byLetter.forEach((k,v) -> System.out.println(k + ": " + v));

        Map<Character,Long> counts = words.stream()
            .collect(Collectors.groupingBy(w -> w.charAt(0), Collectors.counting()));
        System.out.println(counts);
    }
}`},
  {t:'key',html:`<code>Collectors.toUnmodifiableList()</code> (Java 10+) and <code>Stream.toList()</code> (Java 16+) return immutable lists — prefer them when the result shouldn't be mutated.`},
],

/* ── Module 4: Optional & Functional Interfaces ──────────────── */
'p-m4-l1':[
  {t:'text',html:`<p><code>Optional&lt;T&gt;</code> is a container that either holds a non-null value or is empty. It forces callers to explicitly handle the "no value" case, eliminating unexpected <code>NullPointerException</code>s.</p>`},
  {t:'code',label:'Optional class',lang:'Java',code:
`import java.util.*;

public class Main {
    static Optional<String> findUser(int id) {
        Map<Integer,String> db = Map.of(1,"Alice", 2,"Bob");
        return Optional.ofNullable(db.get(id));
    }

    public static void main(String[] args) {
        Optional<String> present = Optional.of("Hello");
        Optional<String> empty   = Optional.empty();

        System.out.println(present.isPresent());           // true
        System.out.println(empty.isEmpty());               // true
        System.out.println(present.orElse("default"));    // Hello
        System.out.println(empty.orElse("default"));      // default
        System.out.println(empty.orElseGet(() -> "computed")); // computed

        findUser(1).map(String::toUpperCase).ifPresent(System.out::println); // ALICE
        findUser(99).ifPresentOrElse(
            u -> System.out.println("Found: " + u),
            ()  -> System.out.println("Not found")
        );
    }
}`},
  {t:'warn',html:`Never call <code>optional.get()</code> without checking <code>isPresent()</code> first — it throws <code>NoSuchElementException</code> if empty. Use <code>orElse()</code>, <code>orElseGet()</code>, or <code>ifPresent()</code>.`},
],

'p-m4-l2':[
  {t:'text',html:`<p>A <strong>functional interface</strong> has exactly one abstract method. The <code>@FunctionalInterface</code> annotation enforces this at compile time. Java's four built-in core functional interfaces in <code>java.util.function</code>:</p><ul><li><code>Function&lt;T,R&gt;</code> — T → R</li><li><code>Predicate&lt;T&gt;</code> — T → boolean</li><li><code>Consumer&lt;T&gt;</code> — T → void</li><li><code>Supplier&lt;T&gt;</code> — () → T</li></ul>`},
  {t:'code',label:'Built-in functional interfaces',lang:'Java',code:
`import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        Function<String,Integer> len = String::length;
        System.out.println(len.apply("hello"));   // 5

        Predicate<Integer> isEven = n -> n % 2 == 0;
        System.out.println(isEven.test(4));  // true
        System.out.println(isEven.test(7));  // false

        Consumer<String> printer = System.out::println;
        printer.accept("Consumer output");

        Supplier<Double> rand = Math::random;
        System.out.println(rand.get());

        Function<Integer,Integer> doubleIt = x -> x * 2;
        Function<Integer,Integer> addTen   = x -> x + 10;
        System.out.println(doubleIt.andThen(addTen).apply(5)); // 20
    }
}`},
  {t:'key',html:`<code>@FunctionalInterface</code> is optional but recommended — it causes a compile error if you accidentally add a second abstract method, protecting lambda compatibility.`},
],

'p-m4-l3':[
  {t:'text',html:`<p><code>Predicate&lt;T&gt;</code> is a boolean-returning function: <code>boolean test(T t)</code>. Combine with <code>and()</code>, <code>or()</code>, <code>negate()</code>.<br><code>Function&lt;T,R&gt;</code> transforms T into R: <code>R apply(T t)</code>. Chain with <code>andThen()</code> and <code>compose()</code>.</p>`},
  {t:'code',label:'Predicate and Function',lang:'Java',code:
`import java.util.*;
import java.util.function.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> positive = n -> n > 0;
        Predicate<Integer> even     = n -> n % 2 == 0;
        Predicate<Integer> posEven  = positive.and(even);

        List<Integer> nums = Arrays.asList(-3,-2,-1,0,1,2,3,4);
        System.out.println(nums.stream().filter(posEven).collect(Collectors.toList())); // [2, 4]

        Function<String,String> trim  = String::trim;
        Function<String,String> upper = String::toUpperCase;
        Function<String,String> clean = trim.andThen(upper);
        System.out.println(clean.apply("  hello world  "));  // HELLO WORLD
    }
}`},
  {t:'tip',html:`<code>f.andThen(g)</code> applies f first, then g. <code>f.compose(g)</code> applies g first, then f. Think: <code>andThen</code> = left-to-right; <code>compose</code> = right-to-left.`},
],

'p-m4-l4':[
  {t:'text',html:`<p><strong>Method references</strong> are compact alternatives to single-method lambdas. Four types:</p><ol><li><code>ClassName::staticMethod</code> — e.g., <code>Math::sqrt</code></li><li><code>instance::instanceMethod</code> — e.g., <code>str::length</code></li><li><code>ClassName::instanceMethod</code> — e.g., <code>String::toUpperCase</code></li><li><code>ClassName::new</code> — constructor reference, e.g., <code>ArrayList::new</code></li></ol>`},
  {t:'code',label:'Method references',lang:'Java',code:
`import java.util.*;
import java.util.stream.*;
import java.util.function.*;

public class Main {
    static int doubleIt(int n) { return n * 2; }

    public static void main(String[] args) {
        // 1. Static
        Function<Integer,Integer> dbl = Main::doubleIt;
        System.out.println(dbl.apply(5));  // 10

        // 2. Bound instance
        String prefix = "Java";
        Predicate<String> startsJ = prefix::equals;
        System.out.println(startsJ.test("Java"));  // true

        // 3. Unbound instance
        List<String> words = Arrays.asList("hello","world","java");
        words.stream().map(String::toUpperCase).forEach(System.out::println);

        // 4. Constructor
        Supplier<List<String>> listMaker = ArrayList::new;
        List<String> list = listMaker.get();
        list.add("created!");
        System.out.println(list);
    }
}`},
  {t:'key',html:`Method references are syntactic sugar for lambdas. <code>String::toUpperCase</code> means exactly <code>s -> s.toUpperCase()</code>. Use whichever is clearer in context.`},
],

/* ── Module 5: SOLID Principles ──────────────────────────────── */
'p-m5-l1':[
  {t:'text',html:`<p><strong>Single Responsibility Principle (SRP)</strong>: a class should have one, and only one, reason to change. If a class handles two concerns, changing either concern forces you to touch — and possibly break — the class.</p>`},
  {t:'code',label:'SRP: split concerns',lang:'Java',code:
`// BAD: one class doing everything
class UserServiceBad {
    void register(String name)   { /* validate + save + send email */ }
    void sendEmail(String email) { /* SMTP logic mixed in */ }
}

// GOOD: each class has one responsibility
class UserRepository {
    void save(String name) { System.out.println("Saving: " + name); }
}
class EmailService {
    void send(String email) { System.out.println("Email -> " + email); }
}
class UserRegistration {
    private UserRepository repo  = new UserRepository();
    private EmailService   email = new EmailService();
    void register(String name, String emailAddr) {
        repo.save(name);
        email.send(emailAddr);
    }
}
class Main {
    public static void main(String[] args) {
        new UserRegistration().register("Alice","alice@example.com");
    }
}`},
  {t:'key',html:`Ask: <em>"How many different reasons could force me to change this class?"</em> If more than one, it has more than one responsibility. Split it.`},
],

'p-m5-l2':[
  {t:'text',html:`<p><strong>Open/Closed Principle (OCP)</strong>: software should be <em>open for extension</em> but <em>closed for modification</em>. Add new features by writing new code, not by editing existing, tested code.</p><p>Achieve this with polymorphism, strategy, or template method patterns.</p>`},
  {t:'code',label:'OCP with strategy pattern',lang:'Java',code:
`interface DiscountStrategy { double apply(double price); }
class NoDiscount    implements DiscountStrategy { public double apply(double p) { return p; } }
class PercentOff implements DiscountStrategy {
    private double pct;
    PercentOff(double pct) { this.pct=pct; }
    public double apply(double p) { return p * (1 - pct/100); }
}
class FlatOff implements DiscountStrategy {
    private double amt;
    FlatOff(double amt) { this.amt=amt; }
    public double apply(double p) { return Math.max(0, p - amt); }
}
class Order {
    private double price;
    private DiscountStrategy strategy;
    Order(double price, DiscountStrategy s) { this.price=price; this.strategy=s; }
    double finalPrice() { return strategy.apply(price); }
}
class Main {
    public static void main(String[] args) {
        System.out.printf("No discount:  $%.2f%n", new Order(100, new NoDiscount()).finalPrice());
        System.out.printf("20%% off:     $%.2f%n", new Order(100, new PercentOff(20)).finalPrice());
        System.out.printf("$15 off:      $%.2f%n", new Order(100, new FlatOff(15)).finalPrice());
    }
}`},
  {t:'key',html:`Adding a <code>BuyOneGetOne</code> discount only requires a new class — no changes to <code>Order</code> or any existing strategy. That's OCP in action.`},
],

'p-m5-l3':[
  {t:'text',html:`<p><strong>Liskov Substitution Principle (LSP)</strong>: if S is a subtype of T, objects of type T may be replaced by objects of type S without breaking correctness. Practically: a subclass must not strengthen preconditions, weaken postconditions, or throw where the parent promised it wouldn't.</p>`},
  {t:'code',label:'LSP in practice',lang:'Java',code:
`// VIOLATION: Penguin can't fly — breaks the Bird contract
// abstract class Bird { abstract void fly(); }
// class Penguin extends Bird { void fly() { throw new UnsupportedOperationException(); } }

// FIX: split flying into an interface
interface Flyable { void fly(); }
abstract class BirdFix { abstract void eat(); }

class Sparrow extends BirdFix implements Flyable {
    @Override public void eat() { System.out.println("Sparrow eating."); }
    @Override public void fly() { System.out.println("Sparrow flying!"); }
}
class Penguin extends BirdFix {
    @Override public void eat()  { System.out.println("Penguin eating."); }
    public void swim()           { System.out.println("Penguin swimming!"); }
}

class Main {
    static void makeFly(Flyable f) { f.fly(); }
    public static void main(String[] args) {
        makeFly(new Sparrow());
        new Penguin().swim();
    }
}`},
  {t:'key',html:`If a subclass throws <code>UnsupportedOperationException</code> for an inherited method, that's almost always an LSP violation — it breaks the contract the parent promised to callers.`},
],

'p-m5-l4':[
  {t:'text',html:`<p><strong>Interface Segregation (ISP)</strong>: prefer many small, specific interfaces over one large "fat" interface — clients shouldn't be forced to implement methods they don't use.</p><p><strong>Dependency Inversion (DIP)</strong>: depend on abstractions (interfaces), not concrete implementations. Inject dependencies rather than creating them inside the class.</p>`},
  {t:'code',label:'ISP + Dependency Injection',lang:'Java',code:
`// ISP: split fat interface into focused ones
interface Readable  { String read(); }
interface Writable  { void write(String data); }

// DIP: UserService depends on abstraction
interface UserRepo { String find(int id); void save(String user); }

class MemoryUserRepo implements UserRepo, Readable {
    private java.util.Map<Integer,String> store = new java.util.HashMap<>();
    @Override public String find(int id) { return store.getOrDefault(id,"null"); }
    @Override public void   save(String u){ store.put(store.size()+1, u); }
    @Override public String read()        { return store.toString(); }
}

class UserService {
    private final UserRepo repo;        // depends on interface, not concrete
    UserService(UserRepo repo) { this.repo = repo; }  // injected
    void register(String name) { repo.save(name); System.out.println("Registered: " + name); }
}

class Main {
    public static void main(String[] args) {
        MemoryUserRepo repo = new MemoryUserRepo();
        UserService svc     = new UserService(repo);  // inject
        svc.register("Alice");
        svc.register("Bob");
        System.out.println(repo.read());
    }
}`},
  {t:'key',html:`Injecting the dependency makes the class <b>testable</b> — in tests, swap the real implementation for a mock. Without DI, <code>new ConcreteRepo()</code> inside the class makes it impossible to isolate.`},
],

/* ── Module 6: JVM Internals & Memory Model ──────────────────── */
'p-m6-l1':[
  {t:'text',html:`<p>The <strong>JVM</strong> turns bytecode into running code. Key components:</p><ul><li><strong>ClassLoader</strong> — loads <code>.class</code> files</li><li><strong>Runtime Data Areas</strong> — method area, heap, stack, PC registers</li><li><strong>Execution Engine</strong> — interpreter + JIT compiler that compiles hot code to native machine code</li><li><strong>Garbage Collector</strong> — reclaims unused heap memory</li></ul>`},
  {t:'code',label:'JVM runtime info',lang:'Java',code:
`public class Main {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.println("CPUs:    " + rt.availableProcessors());
        System.out.printf("Max mem: %,d bytes%n", rt.maxMemory());
        System.out.printf("Used:    %,d bytes%n", rt.totalMemory() - rt.freeMemory());

        Class<?> cls = Main.class;
        System.out.println("Class:   " + cls.getName());
        System.out.println("JVM:     " + System.getProperty("java.vm.name"));
        System.out.println("Version: " + System.getProperty("java.version"));
    }
}`},
  {t:'key',html:`The <b>JIT compiler</b> profiles running code and compiles frequently-executed "hot spots" to native machine code — this is why Java gets faster the longer it runs.`},
],

'p-m6-l2':[
  {t:'text',html:`<p>JVM memory regions:</p><ul><li><strong>Stack</strong> (per thread) — method frames, local variables, references. Fast LIFO; limited size.</li><li><strong>Heap</strong> (shared) — all object instances and arrays. Managed by GC; much larger.</li><li><strong>Method Area</strong> — class metadata, static fields, bytecode.</li></ul>`},
  {t:'code',label:'Stack vs Heap',lang:'Java',code:
`public class Main {
    static int add(int x, int y) {
        int result = x + y;   // x, y, result: on the STACK frame
        return result;        // frame popped on return
    }

    public static void main(String[] args) {
        int a = 10;           // primitive local: on the STACK
        int b = 20;

        String s = new String("hello"); // "s" ref on stack; object on HEAP
        int[] arr = new int[]{1,2,3};   // "arr" ref on stack; array on HEAP

        System.out.println(add(a, b));
        System.out.println(s.length());
        System.out.println(arr.length);
    }
}`},
  {t:'key',html:`References (pointers to objects) live on the stack. The <em>objects they point to</em> live on the heap. When all references to a heap object disappear, the GC can reclaim it.`},
],

'p-m6-l3':[
  {t:'text',html:`<p><strong>Garbage Collection</strong> automatically reclaims heap memory from objects no longer reachable by any live reference. Java's GC is generational: Young generation (most objects die young, collected frequently), Old (Tenured) generation (long-lived objects, collected less often).</p>`},
  {t:'code',label:'GC concepts',lang:'Java',code:
`import java.lang.ref.*;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Runtime rt = Runtime.getRuntime();
        System.out.printf("Free before: %,d%n", rt.freeMemory());

        for (int i = 0; i < 100_000; i++) {
            String s = new String("object " + i); // eligible after loop iter
        }

        System.gc();         // hint — not guaranteed
        Thread.sleep(100);
        System.out.printf("Free after:  %,d%n", rt.freeMemory());

        WeakReference<String> weak = new WeakReference<>(new String("weak"));
        System.out.println("Before GC: " + weak.get());
        System.gc(); Thread.sleep(100);
        System.out.println("After GC:  " + weak.get()); // may be null
    }
}`},
  {t:'key',html:`<b>Don't call <code>System.gc()</code> in production</b> — it's only a hint and causes unnecessary pauses. Tune heap size with JVM flags (<code>-Xms</code>, <code>-Xmx</code>) instead.`},
],

'p-m6-l4':[
  {t:'text',html:`<p>The <strong>Java Memory Model</strong> defines how threads see each other's writes. Without synchronization, a thread may read a stale cached value. Two mechanisms:</p><ul><li><code>volatile</code> — guarantees visibility; all threads immediately see the latest write</li><li><code>synchronized</code> — guarantees both visibility AND atomicity for compound operations</li></ul>`},
  {t:'code',label:'volatile and visibility',lang:'Java',code:
`public class Main {
    static volatile boolean running = true;
    static volatile int     counter = 0;

    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            while (running) counter++;
            System.out.println("Stopped. Counter: " + counter);
        });

        worker.start();
        Thread.sleep(10);
        running = false;      // visible to worker because of volatile
        worker.join();
        System.out.println("Final: " + counter);
    }
}`},
  {t:'warn',html:`<code>volatile</code> guarantees <b>visibility</b> but NOT <b>atomicity</b>. <code>counter++</code> is three operations (read, increment, write) — it can still race. Use <code>AtomicInteger</code> for thread-safe increment.`},
],

/* ── Module 7: Unit Testing with JUnit ───────────────────────── */
'p-m7-l1':[
  {t:'text',html:`<p><strong>JUnit 5</strong> is the standard Java testing framework. A test method is annotated with <code>@Test</code> and contains assertions that verify expected behavior. JUnit discovers and runs all <code>@Test</code> methods automatically.</p><p>Add to Maven <code>pom.xml</code>: <code>junit-jupiter</code> dependency.</p>`},
  {t:'code',label:'JUnit 5 test structure',lang:'Java',code:
`// With JUnit 5 (junit-jupiter dependency required):
// import org.junit.jupiter.api.*;
// import static org.junit.jupiter.api.Assertions.*;

// Production class
class Calculator {
    int add(int a, int b)       { return a + b; }
    int subtract(int a, int b)  { return a - b; }
    double divide(int a, int b) {
        if (b == 0) throw new ArithmeticException("div by zero");
        return (double) a / b;
    }
}

// Test class — plain Java demo (add @Test for real JUnit)
public class Main {
    static Calculator calc = new Calculator();

    static void testAdd()      { assert calc.add(2,3) == 5      : "add failed"; }
    static void testSubtract() { assert calc.subtract(10,3) == 7: "sub failed"; }

    public static void main(String[] args) {
        testAdd();      System.out.println("testAdd passed");
        testSubtract(); System.out.println("testSubtract passed");
        System.out.println(calc.divide(5, 2));  // 2.5
    }
}`},
  {t:'key',html:`Test methods annotated with <code>@Test</code> must be non-static, void, and have no parameters. JUnit creates a new instance of the test class for each test to keep tests isolated.`},
  {t:'tip',html:`Name tests like <code>method_scenario_expectedBehavior()</code> — e.g., <code>divide_byZero_throwsException()</code>. Clear names make failure reports self-documenting.`},
],

'p-m7-l2':[
  {t:'text',html:`<p>JUnit 5 provides a rich set of assertions in <code>org.junit.jupiter.api.Assertions</code>. Always put the <em>expected</em> value first — JUnit's failure message uses this order to say "expected X but was Y."</p>`},
  {t:'code',label:'JUnit assertions',lang:'Java',code:
`// JUnit 5 assertion patterns (requires junit-jupiter on classpath):
// assertEquals(42, calculator.add(20,22));
// assertEquals(3.14, Math.PI, 0.01);         // delta for doubles
// assertTrue(list.isEmpty());
// assertFalse(str.contains("bad"));
// assertNull(result);
// assertNotNull(user);
// assertThrows(IllegalArgumentException.class, () -> method(-1));
// assertAll("person",
//   () -> assertEquals("Alice", person.name()),
//   () -> assertEquals(30, person.age())
// );

// Standalone demo without JUnit
public class Main {
    static void assertEquals(Object expected, Object actual, String msg) {
        if (!expected.equals(actual))
            throw new AssertionError(msg + ": expected " + expected + " but got " + actual);
    }
    public static void main(String[] args) {
        assertEquals(5, 2 + 3, "add");
        assertEquals("HELLO", "hello".toUpperCase(), "upper");
        System.out.println("All assertions passed.");
    }
}`},
  {t:'key',html:`Always put the <b>expected</b> value first and <b>actual</b> second: <code>assertEquals(expected, actual)</code>. This makes failure messages human-readable: "expected 42 but was 40."` },
],

'p-m7-l3':[
  {t:'text',html:`<p>JUnit 5 lifecycle annotations control setup and teardown:</p><ul><li><code>@BeforeEach</code> — before each test (fresh state)</li><li><code>@AfterEach</code> — after each test (cleanup)</li><li><code>@BeforeAll</code> — once before all tests (must be static)</li><li><code>@AfterAll</code> — once after all tests (must be static)</li></ul>`},
  {t:'code',label:'Lifecycle annotations',lang:'Java',code:
`// JUnit 5 lifecycle (requires dependency)
// @BeforeAll  static void setup()    { /* DB connect */ }
// @AfterAll   static void teardown() { /* DB disconnect */ }
// @BeforeEach void init()            { /* reset state */ }
// @AfterEach  void cleanup()         { /* clean up */ }

// Execution order demo in plain Java:
public class Main {
    static void beforeAll()  { System.out.println("[BeforeAll]  Connect DB"); }
    static void afterAll()   { System.out.println("[AfterAll]   Disconnect DB"); }
    void beforeEach()        { System.out.println("[BeforeEach] Reset state"); }
    void afterEach()         { System.out.println("[AfterEach]  Cleanup"); }

    void testOne() { System.out.println("  TEST: testOne"); }
    void testTwo() { System.out.println("  TEST: testTwo"); }

    public static void main(String[] args) {
        Main m = new Main();
        beforeAll();
        m.beforeEach(); m.testOne(); m.afterEach();
        m.beforeEach(); m.testTwo(); m.afterEach();
        afterAll();
    }
}`},
  {t:'key',html:`<code>@BeforeEach</code> ensures each test starts with a clean, consistent state. Shared mutable state between tests causes fragile, order-dependent test suites.`},
],

'p-m7-l4':[
  {t:'text',html:`<p><strong>Mockito</strong> creates <em>mock objects</em> — fake implementations that return controlled values. This isolates the unit under test from real dependencies (databases, APIs, external services).</p><p>Key operations: <code>when(...).thenReturn(...)</code> (stub), <code>verify(...)</code> (assert a call happened).</p>`},
  {t:'code',label:'Mockito concepts',lang:'Java',code:
`// Real Mockito (requires dependency):
// @ExtendWith(MockitoExtension.class)
// class UserServiceTest {
//   @Mock EmailService email;
//   @InjectMocks UserService svc;
//   @Test void register_sendsEmail() {
//     svc.register("alice");
//     verify(email).send("alice@example.com", "Welcome!");
//   }
// }

// Manual fake (same concept — no framework)
interface EmailService { void send(String to, String body); }
class UserService {
    private final EmailService email;
    UserService(EmailService email) { this.email = email; }
    void register(String user) { email.send(user + "@example.com", "Welcome!"); }
}
class FakeEmail implements EmailService {
    int calls; String lastTo;
    public void send(String to, String body) { calls++; lastTo=to; System.out.println("[FAKE] -> " + to); }
}
public class Main {
    public static void main(String[] args) {
        FakeEmail fake = new FakeEmail();
        new UserService(fake).register("alice");
        assert fake.calls == 1            : "Should send one email";
        assert "alice@example.com".equals(fake.lastTo) : "Wrong address";
        System.out.println("All verifications passed!");
    }
}`},
  {t:'tip',html:`Real Mockito: <code>@Mock EmailService mock;</code> then <code>when(mock.send(any(),any())).thenReturn(null);</code> and <code>verify(mock).send("alice@example.com","Welcome!");</code>`},
],

/* ── Module 8: REST API Concepts in Java ─────────────────────── */
'p-m8-l1':[
  {t:'text',html:`<p><strong>REST</strong> (Representational State Transfer) is an architectural style for APIs over HTTP. REST APIs are <em>stateless</em> — each request is self-contained. Core HTTP methods:</p><ul><li><code>GET</code> — retrieve (safe, idempotent)</li><li><code>POST</code> — create</li><li><code>PUT</code> — replace</li><li><code>PATCH</code> — partial update</li><li><code>DELETE</code> — remove</li></ul>`},
  {t:'code',label:'REST concepts in plain Java',lang:'Java',code:
`// REST routes:  GET /users         list all
//               GET /users/{id}    get one
//               POST /users        create
//               DELETE /users/{id} delete
// HTTP codes:   200 OK  201 Created  204 No Content  404 Not Found

import java.util.*;

public class Main {
    record User(int id, String name) {}
    static Map<Integer,User> db  = new HashMap<>();
    static int               seq = 1;

    static User   create(String name)  { User u = new User(seq++,name); db.put(u.id(),u); System.out.println("201 Created: " + u); return u; }
    static User   get(int id)          { User u = db.get(id); System.out.println(u!=null?"200 OK: "+u:"404 Not Found"); return u; }
    static void   delete(int id)       { db.remove(id); System.out.println("204 No Content"); }
    static List<User> list()           { System.out.println("200 OK: " + db.values()); return new ArrayList<>(db.values()); }

    public static void main(String[] args) {
        create("Alice");  create("Bob");
        list();
        get(1);  get(99);
        delete(1);
        list();
    }
}`},
  {t:'key',html:`REST is <b>stateless</b> — the server stores no session between requests. All state needed to process a request must be in the request itself (URL, query params, body, headers).`},
],

'p-m8-l2':[
  {t:'text',html:`<p><strong>Spring Boot</strong> is the most popular Java framework for building REST APIs. Convention-over-configuration and auto-configuration bootstrap a production-ready server with minimal setup. The entry point is <code>@SpringBootApplication</code>.</p>`},
  {t:'code',label:'Spring Boot structure',lang:'Java',code:
`// Maven dependency (pom.xml):
// <dependency>
//   <groupId>org.springframework.boot</groupId>
//   <artifactId>spring-boot-starter-web</artifactId>
// </dependency>

// Application entry point:
// @SpringBootApplication
// public class Application {
//   public static void main(String[] args) {
//     SpringApplication.run(Application.class, args);
//   }
// }

// application.properties:
// server.port=8080
// spring.application.name=my-api

// What Spring Boot auto-configures for you:
public class Main {
    public static void main(String[] args) {
        System.out.println("Spring Boot auto-configures:");
        System.out.println("  - Embedded Tomcat server (port 8080)");
        System.out.println("  - Jackson JSON serialization");
        System.out.println("  - Spring MVC dispatcher");
        System.out.println("  - Error handling (/error endpoint)");
        System.out.println("Start at: https://start.spring.io");
    }
}`},
  {t:'tip',html:`Use <b>start.spring.io</b> (Spring Initializr) to generate a ready-to-run project. Select Web, optionally JPA, Security, etc. Download and open in IntelliJ IDEA or VS Code.`},
],

'p-m8-l3':[
  {t:'text',html:`<p>Spring MVC maps HTTP requests to methods via annotations:</p><ul><li><code>@RestController</code> — all methods auto-serialize return values to JSON</li><li><code>@GetMapping("/path")</code> — handles GET</li><li><code>@PostMapping("/path")</code> — handles POST</li><li><code>@RequestParam</code> — binds query parameters</li></ul>`},
  {t:'code',label:'Controller endpoints',lang:'Java',code:
`// Spring Boot controller (requires spring-boot-starter-web):
// @RestController
// @RequestMapping("/api/users")
// public class UserController {
//   private List<String> users = new ArrayList<>();
//   @GetMapping              public List<String> getAll()                     { return users; }
//   @GetMapping("/{id}")     public String getOne(@PathVariable int id)       { return users.get(id); }
//   @PostMapping             public String create(@RequestBody String name)    { users.add(name); return "Created: "+name; }
//   @GetMapping("/search")   public List<String> search(@RequestParam String q){ return users.stream().filter(u->u.contains(q)).toList(); }
// }

// Same logic in plain Java
import java.util.*;
import java.util.stream.*;

public class Main {
    static List<String> users = new ArrayList<>();
    static List<String> getAll()             { return users; }
    static String       getOne(int id)       { return id<users.size()?users.get(id):"Not found"; }
    static String       create(String name)  { users.add(name); return "Created: "+name; }
    static List<String> search(String q)     { return users.stream().filter(u->u.contains(q)).toList(); }

    public static void main(String[] args) {
        System.out.println(create("Alice"));
        System.out.println(create("Bob"));
        System.out.println(getAll());
        System.out.println(search("Al"));
    }
}`},
  {t:'key',html:`<code>@RestController</code> combines <code>@Controller</code> + <code>@ResponseBody</code>. Every method return value is automatically serialized to JSON by Jackson — no manual conversion needed.`},
],

'p-m8-l4':[
  {t:'text',html:`<p>Key annotations for request/response in Spring:</p><ul><li><code>@RequestBody</code> — deserializes the JSON body into a Java object</li><li><code>@PathVariable</code> — extracts a value from the URL path (<code>/users/{id}</code>)</li><li><code>ResponseEntity&lt;T&gt;</code> — wraps the response with a status code, headers, and body</li></ul>`},
  {t:'code',label:'Request & Response',lang:'Java',code:
`// Full Spring Boot endpoint pattern:
// @GetMapping("/{id}")
// public ResponseEntity<User> getUser(@PathVariable int id) {
//     return userRepo.findById(id)
//         .map(ResponseEntity::ok)
//         .orElse(ResponseEntity.notFound().build());
// }
// @PostMapping
// public ResponseEntity<User> createUser(@RequestBody User user) {
//     User saved = userRepo.save(user);
//     URI loc = URI.create("/api/users/" + saved.id());
//     return ResponseEntity.created(loc).body(saved);
// }

// Plain Java equivalent to demonstrate the concepts
import java.util.*;

public class Main {
    record User(int id, String name) {}

    enum Status { OK, CREATED, NOT_FOUND, NO_CONTENT }
    record Response<T>(Status status, T body) {
        @Override public String toString() { return status + ": " + (body != null ? body : "(empty)"); }
    }

    static Optional<User> db = Optional.of(new User(1,"Alice"));

    static Response<User> getUser(int id) {
        return db.filter(u -> u.id() == id)
            .map(u  -> new Response<>(Status.OK, u))
            .orElse(new Response<>(Status.NOT_FOUND, null));
    }

    public static void main(String[] args) {
        System.out.println(getUser(1));
        System.out.println(getUser(99));
    }
}`},
  {t:'key',html:`<code>ResponseEntity</code> gives full control over the HTTP response — status code, headers, and body. For simple cases where only the body matters, just return the object directly.`},
],

};

/* ════════════════════════════════════════════════════════════
   EDITOR STARTER CODE  (one runnable snippet per lesson)
══════════════════════════════════════════════════════════════ */
const EDITOR_CODE = {
'b-l1':`public class Main {
    public static void main(String[] args) {
        // Java: Write Once, Run Anywhere
        System.out.println("Hello from Java!");
        System.out.println("The JVM runs this bytecode on any platform.");

        String language = "Java";
        int year = 1995;
        System.out.println(language + " was created in " + year);
        // Try changing the message and click Run!
    }
}`,
'b-l2':`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("This is my first Java program.");
        System.out.println("The main method is the entry point.");
        // Add your own println below:
    }
}`,
'b-l3':`public class Main {
    public static void main(String[] args) {
        int age           = 25;
        double price      = 9.99;
        boolean isJavaFun = true;
        char grade        = 'A';
        String name       = "Alice";
        long bigNum       = 8_000_000_000L;

        System.out.println("Name:        " + name);
        System.out.println("Age:         " + age);
        System.out.println("Price:      $" + price);
        System.out.println("Grade:       " + grade);
        System.out.println("Fun?         " + isJavaFun);
        System.out.println("Population:  " + bigNum);
    }
}`,
'b-l4':`public class Main {
    public static void main(String[] args) {
        System.out.println("Line 1");
        System.out.println("Line 2");

        System.out.print("A");
        System.out.print("B");
        System.out.println("C");   // newline at end

        String name = "Alice";
        int score = 95;
        double avg = 87.5;
        System.out.printf("Name: %s%n", name);
        System.out.printf("Score: %d | Average: %.1f%n", score, avg);
    }
}`,
'b-m2-l1':`public class Main {
    public static void main(String[] args) {
        int a = 10, b = 3;
        System.out.println("a + b = " + (a + b));
        System.out.println("a - b = " + (a - b));
        System.out.println("a * b = " + (a * b));
        System.out.println("a / b = " + (a / b));   // integer division!
        System.out.println("a % b = " + (a % b));   // remainder

        double result = (double) a / b;
        System.out.printf("(double)a / b = %.4f%n", result);

        int n = 5;
        n++;
        System.out.println("After n++: " + n);
    }
}`,
'b-m2-l2':`public class Main {
    public static void main(String[] args) {
        int a = 10, b = 20;
        System.out.println("a == b : " + (a == b));
        System.out.println("a != b : " + (a != b));
        System.out.println("a <  b : " + (a <  b));
        System.out.println("a >  b : " + (a >  b));
        System.out.println("a <= b : " + (a <= b));
        System.out.println("a >= b : " + (a >= b));

        String s1 = "hello";
        String s2 = "hello";
        System.out.println("equals: " + s1.equals(s2));
    }
}`,
'b-m2-l3':`public class Main {
    public static void main(String[] args) {
        int age = 20;
        boolean hasID = true;

        boolean canEnter  = age >= 18 && hasID;
        boolean needsHelp = age < 13 || age > 65;
        boolean isMinor   = !(age >= 18);

        System.out.println("Can enter:  " + canEnter);
        System.out.println("Needs help: " + needsHelp);
        System.out.println("Is minor:   " + isMinor);

        // Short-circuit: safe from division by zero
        int x = 0;
        boolean safe = x != 0 && (10 / x > 1);
        System.out.println("Safe check: " + safe);
    }
}`,
'b-m2-l4':`public class Main {
    public static void main(String[] args) {
        int n = 10;
        System.out.println("Start:      " + n);
        n += 5;  System.out.println("After += 5: " + n);
        n -= 3;  System.out.println("After -= 3: " + n);
        n *= 2;  System.out.println("After *= 2: " + n);
        n /= 4;  System.out.println("After /= 4: " + n);
        n %= 4;  System.out.println("After %= 4: " + n);

        String s = "Hello";
        s += ", World!";
        System.out.println(s);
    }
}`,
'b-m3-l1':`public class Main {
    public static void main(String[] args) {
        int temperature = 30;
        if (temperature > 25) {
            System.out.println("It's hot outside!");
        } else {
            System.out.println("Enjoy the cool weather.");
        }
        // Try changing temperature to 15 and run again
    }
}`,
'b-m3-l2':`public class Main {
    public static void main(String[] args) {
        int score = 78;
        String grade;
        if      (score >= 90) { grade = "A"; }
        else if (score >= 80) { grade = "B"; }
        else if (score >= 70) { grade = "C"; }
        else if (score >= 60) { grade = "D"; }
        else                  { grade = "F"; }
        System.out.println("Score: " + score + " -> Grade: " + grade);
        // Try scores: 95, 85, 55
    }
}`,
'b-m3-l3':`public class Main {
    public static void main(String[] args) {
        int day = 3;
        String name;
        switch (day) {
            case 1: name = "Monday";    break;
            case 2: name = "Tuesday";   break;
            case 3: name = "Wednesday"; break;
            case 4: name = "Thursday";  break;
            case 5: name = "Friday";    break;
            case 6:
            case 7: name = "Weekend!";  break;
            default: name = "Unknown";
        }
        System.out.println("Day " + day + " is " + name);
        // Try day = 6 to see fall-through grouping
    }
}`,
'b-m3-l4':`public class Main {
    public static void main(String[] args) {
        int age = 20;
        String status = age >= 18 ? "Adult" : "Minor";
        System.out.println(status);
        System.out.println("Fee: " + (age < 12 ? "Free" : "$10"));

        int n = 0;
        String sign = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
        System.out.println(n + " is " + sign);
    }
}`,
'b-m4-l1':`public class Main {
    public static void main(String[] args) {
        System.out.print("Count up:   ");
        for (int i = 1; i <= 5; i++) System.out.print(i + " ");
        System.out.println();

        System.out.print("Count down: ");
        for (int i = 5; i >= 1; i--) System.out.print(i + " ");
        System.out.println();

        int[] nums = {3, 1, 4, 1, 5, 9};
        int sum = 0;
        for (int num : nums) sum += num;
        System.out.println("Sum: " + sum);
    }
}`,
'b-m4-l2':`public class Main {
    public static void main(String[] args) {
        int count = 1;
        while (count <= 5) {
            System.out.print(count + " ");
            count++;
        }
        System.out.println();

        int sum = 0, n = 1;
        while (sum < 50) { sum += n; n++; }
        System.out.println("Reached >= 50 at n=" + (n-1) + ", sum=" + sum);
    }
}`,
'b-m4-l3':`public class Main {
    public static void main(String[] args) {
        int n = 1;
        do {
            System.out.print(n + " ");
            n++;
        } while (n <= 5);
        System.out.println();

        // Runs even when condition starts false
        int x = 100;
        do {
            System.out.println("Runs once even though x=" + x + " is not < 5");
        } while (x < 5);
    }
}`,
'b-m4-l4':`public class Main {
    public static void main(String[] args) {
        System.out.print("break:    ");
        for (int i = 0; i < 10; i++) {
            if (i == 5) break;
            System.out.print(i + " ");
        }
        System.out.println();

        System.out.print("continue: ");
        for (int i = 0; i < 10; i++) {
            if (i % 2 == 0) continue;
            System.out.print(i + " ");
        }
        System.out.println();
    }
}`,
'b-m5-l1':`public class Main {
    static void greet() {
        System.out.println("Hello from a method!");
    }
    static void sayHi(String name) {
        System.out.println("Hi, " + name + "!");
    }
    public static void main(String[] args) {
        greet();
        greet();           // reuse — no duplication
        sayHi("Alice");
        sayHi("Bob");
    }
}`,
'b-m5-l2':`public class Main {
    static void printInfo(String name, int age) {
        System.out.println(name + " is " + age + " years old.");
    }
    static void repeat(String text, int times) {
        for (int i = 0; i < times; i++) System.out.println(text);
    }
    public static void main(String[] args) {
        printInfo("Alice", 25);
        printInfo("Bob",   30);
        repeat("Java!", 3);
    }
}`,
'b-m5-l3':`public class Main {
    static int add(int a, int b) { return a + b; }
    static double circleArea(double r) { return Math.PI * r * r; }
    static boolean isEven(int n) { return n % 2 == 0; }

    public static void main(String[] args) {
        System.out.println("3 + 7 = " + add(3, 7));
        System.out.printf("Circle area (r=5): %.2f%n", circleArea(5.0));
        System.out.println("4 is even: " + isEven(4));
        System.out.println("7 is even: " + isEven(7));
    }
}`,
'b-m5-l4':`public class Main {
    static int    add(int a, int b)          { return a + b; }
    static double add(double a, double b)    { return a + b; }
    static int    add(int a, int b, int c)   { return a + b + c; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));        // int version
        System.out.println(add(2.5, 3.5));    // double version
        System.out.println(add(1, 2, 3));     // 3-param version
    }
}`,
'b-m6-l1':`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] scores = new int[5];
        System.out.println("Default: " + Arrays.toString(scores));

        String[] days = {"Mon", "Tue", "Wed", "Thu", "Fri"};
        System.out.println("Days:    " + Arrays.toString(days));
        System.out.println("Length:  " + days.length);

        scores[0] = 90; scores[1] = 85; scores[2] = 92;
        System.out.println("Scores:  " + Arrays.toString(scores));
    }
}`,
'b-m6-l2':`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String[] fruits = {"Apple", "Banana", "Cherry", "Date"};
        System.out.println("First: " + fruits[0]);
        System.out.println("Last:  " + fruits[fruits.length - 1]);

        fruits[1] = "Blueberry";
        System.out.println("After edit: " + Arrays.toString(fruits));

        int[] orig = {1, 2, 3, 4, 5};
        int[] copy = Arrays.copyOf(orig, orig.length);
        copy[0] = 99;
        System.out.println("Orig: " + Arrays.toString(orig));
        System.out.println("Copy: " + Arrays.toString(copy));
    }
}`,
'b-m6-l3':`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] nums = {10, 20, 30, 40, 50};
        System.out.print("Values: ");
        for (int n : nums) System.out.print(n + " ");
        System.out.println();

        int sum = 0, max = nums[0];
        for (int n : nums) { sum += n; if (n > max) max = n; }
        System.out.println("Sum: " + sum + "  Max: " + max);

        int[] unsorted = {5, 2, 8, 1, 9, 3};
        Arrays.sort(unsorted);
        System.out.println("Sorted: " + Arrays.toString(unsorted));
    }
}`,
'b-m6-l4':`public class Main {
    public static void main(String[] args) {
        int[][] grid = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("grid[1][2] = " + grid[1][2]);

        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++)
                System.out.printf("%3d", grid[r][c]);
            System.out.println();
        }
    }
}`,
'b-m7-l1':`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // Simulating input with a string (no keyboard needed here)
        Scanner sc = new Scanner("Alice\n");
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        System.out.println("Hello, " + name + "!");
        sc.close();
    }
}`,
'b-m7-l2':`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc1 = new Scanner("Java Developer\n");
        String word = sc1.next();          // reads one word
        System.out.println("First word: " + word);
        sc1.close();

        Scanner sc2 = new Scanner("John Smith\n");
        String full = sc2.nextLine();      // reads whole line
        System.out.println("Full name:  " + full);
        sc2.close();
    }
}`,
'b-m7-l3':`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner("25\n9.99\n");
        int age      = sc.nextInt();
        double price = sc.nextDouble();
        System.out.printf("Age: %d%n", age);
        System.out.printf("Price: $%.2f%n", price);

        Scanner sc2 = new Scanner("42\n");
        if (sc2.hasNextInt()) System.out.println("Read: " + sc2.nextInt());
        sc.close(); sc2.close();
    }
}`,
'b-m7-l4':`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // Simulates: bad text, out-of-range, then valid
        Scanner sc = new Scanner("abc\n-5\n25\n");
        int age = -1;
        while (age < 0 || age > 120) {
            System.out.print("Enter age (0-120): ");
            if (sc.hasNextInt()) {
                age = sc.nextInt();
                if (age < 0 || age > 120) { System.out.println("Out of range!"); age = -1; }
            } else { System.out.println("Not a number!"); sc.next(); }
        }
        System.out.println("Valid age: " + age);
        sc.close();
    }
}`,
'b-m8-l1':`public class Main {
    static class Dog {
        String name, breed;
        int age;
        void bark() { System.out.println(name + " says: Woof!"); }
    }
    public static void main(String[] args) {
        Dog d1 = new Dog();
        d1.name = "Rex"; d1.breed = "Labrador"; d1.age = 3;

        Dog d2 = new Dog();
        d2.name = "Bella"; d2.breed = "Poodle"; d2.age = 5;

        d1.bark();
        d2.bark();
        System.out.println(d1.name + " is a " + d1.breed + ", age " + d1.age);
    }
}`,
'b-m8-l2':`public class Main {
    static class Dog {
        String name;
        int age;
        Dog(String name, int age) { this.name = name; this.age = age; }
        void describe() { System.out.println(name + " is " + age + " years old."); }
    }
    public static void main(String[] args) {
        Dog rex   = new Dog("Rex",   3);
        Dog bella = new Dog("Bella", 5);
        rex.describe();
        bella.describe();
    }
}`,
'b-m8-l3':`public class Main {
    static class BankAccount {
        String owner;
        double balance;
        BankAccount(String owner, double initial) { this.owner = owner; this.balance = initial; }
        void deposit(double a)  { if (a > 0) balance += a; }
        void withdraw(double a) { if (a > 0 && a <= balance) balance -= a; }
        void print() { System.out.printf("%s: $%.2f%n", owner, balance); }
    }
    public static void main(String[] args) {
        BankAccount alice = new BankAccount("Alice", 1000.00);
        BankAccount bob   = new BankAccount("Bob",    500.00);
        alice.deposit(250);
        bob.withdraw(100);
        alice.print();
        bob.print();
    }
}`,
'b-m8-l4':`public class Main {
    static class Point {
        int x, y;
        Point(int x, int y) { this.x = x; this.y = y; }
        Point() { this(0, 0); }
        void moveTo(int x, int y) { this.x = x; this.y = y; }
        void print() { System.out.println("(" + x + ", " + y + ")"); }
    }
    public static void main(String[] args) {
        Point p1 = new Point(3, 4);
        Point p2 = new Point();
        p1.print();   // (3, 4)
        p2.print();   // (0, 0)
        p1.moveTo(10, 20);
        p1.print();   // (10, 20)
    }
}`,

/* ══════════════════════════════════════════════════════════════
   INTERMEDIATE TRACK — editor code
══════════════════════════════════════════════════════════════ */
'i-l1': `class Animal {
    String name;
    Animal(String name) { this.name = name; }
    void speak() { System.out.println(name + " makes a sound"); }
}
class Dog extends Animal {
    Dog(String name) { super(name); }
    @Override
    void speak() { System.out.println(name + " barks!"); }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal("Generic");
        Dog d = new Dog("Rex");
        a.speak();
        d.speak();
        Animal poly = new Dog("Buddy");
        poly.speak();
    }
}`,

'i-l2': `class Shape {
    double area() { return 0; }
    void describe() { System.out.println("Area: " + area()); }
}
class Circle extends Shape {
    double radius;
    Circle(double r) { this.radius = r; }
    @Override double area() { return Math.PI * radius * radius; }
}
class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(5), new Rectangle(4, 6) };
        for (Shape s : shapes) s.describe();
    }
}`,

'i-l3': `abstract class Vehicle {
    String brand;
    Vehicle(String brand) { this.brand = brand; }
    abstract void fuelUp();
    void start() { System.out.println(brand + " starting..."); }
}
class Car extends Vehicle {
    Car(String b) { super(b); }
    @Override void fuelUp() { System.out.println(brand + " fueling with gasoline"); }
}
class ElectricCar extends Vehicle {
    ElectricCar(String b) { super(b); }
    @Override void fuelUp() { System.out.println(brand + " charging battery"); }
}
public class Main {
    public static void main(String[] args) {
        Vehicle[] v = { new Car("Toyota"), new ElectricCar("Tesla") };
        for (Vehicle x : v) { x.start(); x.fuelUp(); }
    }
}`,

'i-m1-l4': `class Animal { void breathe() { System.out.println("breathing"); } }
class Dog extends Animal { void bark() { System.out.println("Woof!"); } }
class Cat extends Animal { void meow() { System.out.println("Meow!"); } }
public class Main {
    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Dog() };
        for (Animal a : animals) {
            a.breathe();
            if (a instanceof Dog) {
                ((Dog) a).bark();
            } else if (a instanceof Cat) {
                ((Cat) a).meow();
            }
        }
    }
}`,

'i-m2-l1': `interface Drawable {
    void draw();
    default String getColor() { return "black"; }
}
interface Resizable {
    void resize(double factor);
}
class Square implements Drawable, Resizable {
    double side;
    Square(double side) { this.side = side; }
    @Override public void draw() { System.out.println("Square side=" + side); }
    @Override public void resize(double f) { side *= f; System.out.println("Resized to " + side); }
}
public class Main {
    public static void main(String[] args) {
        Square sq = new Square(5);
        sq.draw(); sq.resize(2); sq.draw();
        System.out.println("Color: " + sq.getColor());
    }
}`,

'i-m2-l2': `interface Logger {
    void log(String msg);
    default void info(String msg)  { log("[INFO] " + msg); }
    default void warn(String msg)  { log("[WARN] " + msg); }
    default void error(String msg) { log("[ERROR] " + msg); }
}
class ConsoleLogger implements Logger {
    @Override public void log(String msg) { System.out.println(msg); }
}
public class Main {
    public static void main(String[] args) {
        Logger logger = new ConsoleLogger();
        logger.info("Application started");
        logger.warn("Low memory");
        logger.error("Connection failed");
    }
}`,

'i-m2-l3': `interface Flyable  { default void fly()  { System.out.println("Flying!"); } }
interface Swimmable { default void swim() { System.out.println("Swimming!"); } }
interface Walkable  { void walk(); }
class Duck implements Flyable, Swimmable, Walkable {
    public void walk() { System.out.println("Duck waddling"); }
}
public class Main {
    public static void main(String[] args) {
        Duck duck = new Duck();
        duck.fly(); duck.swim(); duck.walk();
        Flyable f = duck;
        f.fly();
    }
}`,

'i-m2-l4': `@FunctionalInterface
interface MathOperation { int operate(int a, int b); }
@FunctionalInterface
interface Greeter { String greet(String name); }
public class Main {
    public static void main(String[] args) {
        MathOperation add      = (a, b) -> a + b;
        MathOperation multiply = (a, b) -> a * b;
        Greeter formal = name -> "Good day, " + name;
        Greeter casual = name -> "Hey " + name + "!";
        System.out.println(add.operate(5, 3));
        System.out.println(multiply.operate(5, 3));
        System.out.println(formal.greet("Alice"));
        System.out.println(casual.greet("Bob"));
    }
}`,

'i-m3-l1': `public class Main {
    static int divide(int a, int b) { return a / b; }
    public static void main(String[] args) {
        try {
            System.out.println("10 / 2 = " + divide(10, 2));
            System.out.println("5 / 0 = "  + divide(5, 0));
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        } finally {
            System.out.println("Finally always runs");
        }
        System.out.println("Program continues...");
    }
}`,

'i-m3-l2': `class InsufficientFundsException extends Exception {
    double shortfall;
    InsufficientFundsException(double s) { super("Need $" + s + " more"); this.shortfall = s; }
}
class BankAccount {
    double balance;
    BankAccount(double b) { this.balance = b; }
    void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) throw new InsufficientFundsException(amount - balance);
        balance -= amount;
        System.out.println("Withdrew $" + amount + ". Balance: $" + balance);
    }
}
public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount(100);
        try { acc.withdraw(50); acc.withdraw(80); }
        catch (InsufficientFundsException e) { System.out.println(e.getMessage()); }
    }
}`,

'i-m3-l3': `public class Main {
    public static void main(String[] args) {
        String[] data = { "42", null, "abc", "0", "100" };
        for (String s : data) {
            try {
                int val    = Integer.parseInt(s);
                int result = 1000 / val;
                System.out.println("1000 / " + val + " = " + result);
            } catch (NullPointerException e)  { System.out.println("Null encountered"); }
              catch (NumberFormatException e)  { System.out.println("Not a number: " + s); }
              catch (ArithmeticException e)    { System.out.println("Division by zero"); }
        }
    }
}`,

'i-m3-l4': `public class Main {
    static class Resource implements AutoCloseable {
        String name;
        Resource(String n) { this.name = n; System.out.println(n + " opened"); }
        void use() { System.out.println(name + " in use"); }
        public void close() { System.out.println(name + " closed"); }
    }
    public static void main(String[] args) {
        try (Resource r1 = new Resource("DB"); Resource r2 = new Resource("File")) {
            r1.use(); r2.use();
        }
        System.out.println("After try-with-resources");
    }
}`,

'i-m4-l1': `import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple"); fruits.add("Banana"); fruits.add("Cherry");
        fruits.add(1, "Blueberry");
        System.out.println("Size: " + fruits.size());
        System.out.println("Index 1: " + fruits.get(1));
        fruits.remove("Banana");
        Collections.sort(fruits);
        System.out.println("Sorted: " + fruits);
        for (String f : fruits) System.out.println("  " + f);
    }
}`,

'i-m4-l2': `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Deque<String> stack = new LinkedList<>();
        stack.push("first"); stack.push("second"); stack.push("third");
        System.out.println("Stack top: " + stack.peek());
        System.out.println("Popped: "   + stack.pop());
        Queue<String> queue = new LinkedList<>();
        queue.offer("A"); queue.offer("B"); queue.offer("C");
        System.out.println("Queue front: " + queue.peek());
        System.out.println("Polled: "     + queue.poll());
        System.out.println("Queue: "      + queue);
    }
}`,

'i-m4-l3': `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95); scores.put("Bob", 87); scores.put("Charlie", 92);
        scores.put("Alice", 98);
        System.out.println("Alice: " + scores.get("Alice"));
        System.out.println("Dave: "  + scores.getOrDefault("Dave", 0));
        System.out.println("Has Bob: " + scores.containsKey("Bob"));
        for (Map.Entry<String, Integer> e : scores.entrySet())
            System.out.println(e.getKey() + " -> " + e.getValue());
    }
}`,

'i-m4-l4': `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Set<String> set1 = new HashSet<>(Arrays.asList("A","B","C","D"));
        Set<String> set2 = new HashSet<>(Arrays.asList("C","D","E","F"));
        Set<String> union = new HashSet<>(set1); union.addAll(set2);
        Set<String> inter = new HashSet<>(set1); inter.retainAll(set2);
        Set<String> diff  = new HashSet<>(set1); diff.removeAll(set2);
        System.out.println("Union:        " + new TreeSet<>(union));
        System.out.println("Intersection: " + new TreeSet<>(inter));
        System.out.println("Difference:   " + new TreeSet<>(diff));
    }
}`,

'i-m5-l1': `class Box<T> {
    private T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    void set(T value) { this.value = value; }
    @Override public String toString() { return "Box[" + value + "]"; }
}
public class Main {
    public static void main(String[] args) {
        Box<String>  strBox = new Box<>("Hello");
        Box<Integer> intBox = new Box<>(42);
        Box<Double>  dblBox = new Box<>(3.14);
        System.out.println(strBox);
        System.out.println(intBox.get() * 2);
        dblBox.set(2.71);
        System.out.println(dblBox);
    }
}`,

'i-m5-l2': `import java.util.*;
public class Main {
    static <T extends Comparable<T>> T max(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }
    static <T> void swap(T[] arr, int i, int j) { T tmp=arr[i]; arr[i]=arr[j]; arr[j]=tmp; }
    static <T> List<T> repeat(T item, int times) {
        List<T> list = new ArrayList<>();
        for (int i = 0; i < times; i++) list.add(item);
        return list;
    }
    public static void main(String[] args) {
        System.out.println(max(3, 7));
        System.out.println(max("apple", "banana"));
        Integer[] arr = {1, 2, 3, 4};
        swap(arr, 0, 3);
        System.out.println(Arrays.toString(arr));
        System.out.println(repeat("Java", 3));
    }
}`,

'i-m5-l3': `import java.util.*;
public class Main {
    static <T extends Number> double sum(List<T> list) {
        double total = 0; for (T item : list) total += item.doubleValue(); return total;
    }
    static <T extends Comparable<T>> T findMin(List<T> list) {
        T min = list.get(0); for (T item : list) if (item.compareTo(min) < 0) min = item; return min;
    }
    public static void main(String[] args) {
        System.out.println("Sum ints:    " + sum(Arrays.asList(1, 2, 3, 4, 5)));
        System.out.println("Sum doubles: " + sum(Arrays.asList(1.5, 2.5, 0.5)));
        System.out.println("Min int:     " + findMin(Arrays.asList(3,1,4,1,5)));
        System.out.println("Min string:  " + findMin(Arrays.asList("cherry","apple","banana")));
    }
}`,

'i-m5-l4': `import java.util.*;
public class Main {
    static double sumWild(List<? extends Number> list) {
        double total = 0; for (Number n : list) total += n.doubleValue(); return total;
    }
    static void addNumbers(List<? super Integer> list) { list.add(10); list.add(20); }
    static void printAll(List<?> list) { for (Object o : list) System.out.print(o + " "); System.out.println(); }
    public static void main(String[] args) {
        List<Integer> ints    = new ArrayList<>(Arrays.asList(1, 2, 3));
        List<Double>  doubles = Arrays.asList(1.1, 2.2, 3.3);
        System.out.println(sumWild(ints));
        System.out.println(sumWild(doubles));
        addNumbers(ints);
        printAll(ints);
    }
}`,

'i-m6-l1': `import java.io.*;
public class Main {
    public static void main(String[] args) {
        File file = new File("temp.txt");
        try {
            try (FileWriter fw = new FileWriter(file)) { fw.write("Line 1\nLine 2\nLine 3"); }
            try (FileReader fr = new FileReader(file)) {
                int ch; StringBuilder sb = new StringBuilder();
                while ((ch = fr.read()) != -1) sb.append((char) ch);
                System.out.println("Read:\n" + sb);
            }
        } catch (IOException e) { System.out.println("Error: " + e.getMessage()); }
        finally { file.delete(); }
    }
}`,

'i-m6-l2': `import java.io.*;
public class Main {
    public static void main(String[] args) {
        File file = new File("log.txt");
        try {
            try (PrintWriter pw = new PrintWriter(new FileWriter(file))) {
                pw.println("2024-01-01: App started");
                pw.printf("Total users: %d%n", 42);
            }
            try (PrintWriter pw = new PrintWriter(new FileWriter(file, true))) {
                pw.println("2024-01-01: App stopped");
            }
            try (BufferedReader br = new BufferedReader(new FileReader(file))) {
                String line;
                while ((line = br.readLine()) != null) System.out.println(line);
            }
        } catch (IOException e) { System.out.println(e.getMessage()); }
        finally { file.delete(); }
    }
}`,

'i-m6-l3': `import java.io.*;
public class Main {
    public static void main(String[] args) {
        File file = new File("data.txt");
        String[] lines = {"Alice,25,Engineer","Bob,30,Manager","Carol,28,Designer"};
        try {
            try (BufferedWriter bw = new BufferedWriter(new FileWriter(file))) {
                for (String line : lines) { bw.write(line); bw.newLine(); }
            }
            try (BufferedReader br = new BufferedReader(new FileReader(file))) {
                String line;
                while ((line = br.readLine()) != null) {
                    String[] p = line.split(",");
                    System.out.printf("%-7s| %-4s| %s%n", p[0], p[1], p[2]);
                }
            }
        } catch (IOException e) { System.out.println(e.getMessage()); }
        finally { file.delete(); }
    }
}`,

'i-m6-l4': `import java.io.*;
public class Main {
    static class Person implements Serializable {
        private static final long serialVersionUID = 1L;
        String name; int age; transient String password;
        Person(String n, int a, String p) { name=n; age=a; password=p; }
        public String toString() { return name+", age="+age+", pwd="+password; }
    }
    public static void main(String[] args) throws Exception {
        Person p = new Person("Alice", 30, "secret123");
        System.out.println("Before: " + p);
        File f = new File("person.ser");
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(f))) { oos.writeObject(p); }
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(f))) {
            System.out.println("After:  " + (Person) ois.readObject());
        }
        f.delete();
    }
}`,

'i-m7-l1': `public class Main {
    enum Day {
        MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY;
        boolean isWeekend() { return this == SATURDAY || this == SUNDAY; }
    }
    public static void main(String[] args) {
        Day today = Day.WEDNESDAY;
        System.out.println("Today: " + today + " (ordinal " + today.ordinal() + ")");
        System.out.println("Weekend? " + today.isWeekend());
        for (Day d : Day.values()) System.out.println(d + (d.isWeekend() ? " (weekend)" : ""));
    }
}`,

'i-m7-l2': `public class Main {
    enum Planet {
        MERCURY(3.303e+23, 2.4397e6), VENUS(4.869e+24, 6.0518e6),
        EARTH(5.976e+24, 6.37814e6),  MARS(6.421e+23, 3.3972e6);
        final double mass, radius;
        static final double G = 6.67300E-11;
        Planet(double m, double r) { mass=m; radius=r; }
        double surfaceGravity() { return G * mass / (radius * radius); }
        double surfaceWeight(double otherMass) { return otherMass * surfaceGravity(); }
    }
    public static void main(String[] args) {
        double mass = 75.0 / Planet.EARTH.surfaceGravity();
        for (Planet p : Planet.values())
            System.out.printf("Weight on %-8s: %.2f N%n", p, p.surfaceWeight(mass));
    }
}`,

'i-m7-l3': `public class Main {
    enum Operation {
        ADD      { @Override double apply(double x, double y) { return x + y; } },
        SUBTRACT { @Override double apply(double x, double y) { return x - y; } },
        MULTIPLY { @Override double apply(double x, double y) { return x * y; } },
        DIVIDE   { @Override double apply(double x, double y) { return x / y; } };
        abstract double apply(double x, double y);
    }
    public static void main(String[] args) {
        double x = 10, y = 3;
        for (Operation op : Operation.values())
            System.out.printf("%.1f %s %.1f = %.2f%n", x, op, y, op.apply(x, y));
    }
}`,

'i-m7-l4': `import java.util.*;
public class Main {
    enum Permission { READ, WRITE, EXECUTE, DELETE }
    public static void main(String[] args) {
        EnumSet<Permission> admin = EnumSet.allOf(Permission.class);
        EnumSet<Permission> user  = EnumSet.of(Permission.READ, Permission.WRITE);
        EnumSet<Permission> guest = EnumSet.of(Permission.READ);
        EnumMap<Permission, String> desc = new EnumMap<>(Permission.class);
        desc.put(Permission.READ, "View"); desc.put(Permission.WRITE, "Modify");
        desc.put(Permission.EXECUTE, "Run"); desc.put(Permission.DELETE, "Remove");
        System.out.println("Admin: " + admin);
        System.out.println("Guest has WRITE: " + guest.contains(Permission.WRITE));
        desc.forEach((p, d) -> System.out.println(p + ": " + d));
    }
}`,

'i-m8-l1': `public class Main {
    static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }
    static int sumTo(int n)     { if (n <= 0) return 0; return n + sumTo(n - 1); }
    static String reverse(String s) {
        if (s.isEmpty()) return s;
        return reverse(s.substring(1)) + s.charAt(0);
    }
    public static void main(String[] args) {
        System.out.println("5! = "       + factorial(5));
        System.out.println("Sum 1-10 = " + sumTo(10));
        System.out.println("Reversed: "  + reverse("Hello"));
    }
}`,

'i-m8-l2': `public class Main {
    static long fibSlow(int n) { if (n<=1) return n; return fibSlow(n-1)+fibSlow(n-2); }
    static long fibMemo(int n, long[] memo) {
        if (n <= 1) return n;
        if (memo[n] != 0) return memo[n];
        return memo[n] = fibMemo(n-1, memo) + fibMemo(n-2, memo);
    }
    public static void main(String[] args) {
        System.out.print("Fibonacci: ");
        for (int i = 0; i <= 10; i++) System.out.print(fibSlow(i) + " ");
        System.out.println();
        long[] memo = new long[100];
        System.out.println("fib(40) = " + fibMemo(40, memo));
        System.out.println("fib(50) = " + fibMemo(50, memo));
    }
}`,

'i-m8-l3': `public class Main {
    static int binarySearch(int[] arr, int target, int lo, int hi) {
        if (lo > hi) return -1;
        int mid = (lo + hi) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target)  return binarySearch(arr, target, mid+1, hi);
        return binarySearch(arr, target, lo, mid-1);
    }
    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        System.out.println("Search 23: index " + binarySearch(arr, 23, 0, arr.length-1));
        System.out.println("Search 38: index " + binarySearch(arr, 38, 0, arr.length-1));
        System.out.println("Search 50: index " + binarySearch(arr, 50, 0, arr.length-1));
    }
}`,

'i-m8-l4': `public class Main {
    static int moves = 0;
    static void hanoi(int n, char from, char to, char via) {
        if (n == 1) { System.out.println("Move disk 1: " + from + " -> " + to); moves++; return; }
        hanoi(n-1, from, via, to);
        System.out.println("Move disk " + n + ": " + from + " -> " + to); moves++;
        hanoi(n-1, via, to, from);
    }
    public static void main(String[] args) {
        int disks = 3;
        System.out.println("Hanoi (" + disks + " disks):");
        hanoi(disks, 'A', 'C', 'B');
        System.out.println("Moves: " + moves + " (min=" + ((1<<disks)-1) + ")");
    }
}`,

/* ══════════════════════════════════════════════════════════════
   PROFESSIONAL TRACK — editor code
══════════════════════════════════════════════════════════════ */
'p-l1': `public class Main {
    static class DatabaseConnection {
        private static volatile DatabaseConnection instance;
        private final String url;
        private DatabaseConnection(String url) { this.url=url; System.out.println("Connected: "+url); }
        static DatabaseConnection getInstance() {
            if (instance == null) {
                synchronized (DatabaseConnection.class) {
                    if (instance == null) instance = new DatabaseConnection("jdbc:mysql://localhost/db");
                }
            }
            return instance;
        }
        void query(String sql) { System.out.println("SQL: " + sql); }
    }
    public static void main(String[] args) {
        DatabaseConnection db1 = DatabaseConnection.getInstance();
        DatabaseConnection db2 = DatabaseConnection.getInstance();
        System.out.println("Same instance: " + (db1 == db2));
        db1.query("SELECT * FROM users");
    }
}`,

'p-l2': `public class Main {
    interface Shape { double area(); String name(); }
    static class Circle implements Shape {
        double r; Circle(double r) { this.r=r; }
        public double area() { return Math.PI * r * r; }
        public String name() { return "Circle(r="+r+")"; }
    }
    static class Rectangle implements Shape {
        double w,h; Rectangle(double w,double h) { this.w=w; this.h=h; }
        public double area() { return w * h; }
        public String name() { return "Rect("+w+"x"+h+")"; }
    }
    static class ShapeFactory {
        static Shape create(String type, double... args) {
            return switch (type.toLowerCase()) {
                case "circle"    -> new Circle(args[0]);
                case "rectangle" -> new Rectangle(args[0], args[1]);
                default -> throw new IllegalArgumentException("Unknown: " + type);
            };
        }
    }
    public static void main(String[] args) {
        Shape[] shapes = { ShapeFactory.create("circle",5), ShapeFactory.create("rectangle",4,6) };
        for (Shape s : shapes) System.out.printf("%s area=%.2f%n", s.name(), s.area());
    }
}`,

'p-l3': `import java.util.*;
public class Main {
    interface Observer { void update(String event, Object data); }
    static class EventBus {
        Map<String, List<Observer>> listeners = new HashMap<>();
        void subscribe(String event, Observer o) { listeners.computeIfAbsent(event, k -> new ArrayList<>()).add(o); }
        void publish(String event, Object data) { listeners.getOrDefault(event, List.of()).forEach(o -> o.update(event, data)); }
    }
    public static void main(String[] args) {
        EventBus bus = new EventBus();
        bus.subscribe("login", (e,d) -> System.out.println("Logger: "+d+" logged in"));
        bus.subscribe("login", (e,d) -> System.out.println("Security: login from "+d));
        bus.subscribe("purchase", (e,d) -> System.out.println("Email: receipt for $"+d));
        bus.publish("login", "Alice");
        bus.publish("login", "Bob");
        bus.publish("purchase", 99.99);
    }
}`,

'p-m1-l4': `import java.util.*;
public class Main {
    static class HttpRequest {
        final String method, url, body; final Map<String,String> headers;
        private HttpRequest(Builder b) { method=b.method; url=b.url; body=b.body; headers=b.headers; }
        public String toString() { return method+" "+url+"\nHeaders:"+headers+"\nBody:"+body; }
        static class Builder {
            String method="GET", url, body; Map<String,String> headers=new HashMap<>();
            Builder url(String u)    { url=u; return this; }
            Builder method(String m) { method=m; return this; }
            Builder header(String k,String v) { headers.put(k,v); return this; }
            Builder body(String b)   { body=b; return this; }
            HttpRequest build()      { return new HttpRequest(this); }
        }
    }
    public static void main(String[] args) {
        HttpRequest req = new HttpRequest.Builder()
            .method("POST").url("https://api.example.com/users")
            .header("Content-Type","application/json")
            .header("Authorization","Bearer token123")
            .body("{\"name\":\"Alice\"}").build();
        System.out.println(req);
    }
}`,

'p-m2-l1': `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> { for (int i=0;i<3;i++) System.out.println("Thread-1: "+i); });
        Thread t2 = new Thread(() -> { for (int i=0;i<3;i++) System.out.println("Runnable: "+i); }, "Worker");
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println("Both threads done");
        System.out.println("Current: " + Thread.currentThread().getName());
    }
}`,

'p-m2-l2': `import java.util.concurrent.*;
public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        Callable<Integer> task1 = () -> { Thread.sleep(100); return 42; };
        Callable<String>  task2 = () -> { Thread.sleep(50);  return "Hello from thread"; };
        Future<Integer> f1 = executor.submit(task1);
        Future<String>  f2 = executor.submit(task2);
        System.out.println("Tasks submitted...");
        System.out.println("Result 1: " + f1.get());
        System.out.println("Result 2: " + f2.get());
        executor.shutdown();
    }
}`,

'p-m2-l3': `public class Main {
    static class Counter {
        private int count = 0;
        synchronized void increment() { count++; }
        synchronized int get() { return count; }
    }
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        Thread[] threads = new Thread[10];
        for (int i=0;i<10;i++) threads[i]=new Thread(()->{for(int j=0;j<100;j++) counter.increment();});
        for (Thread t : threads) t.start();
        for (Thread t : threads) t.join();
        System.out.println("Expected: 1000, Got: " + counter.get());
    }
}`,

'p-m2-l4': `import java.util.concurrent.*;
import java.util.*;
public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        List<Future<String>> results = new ArrayList<>();
        for (int i=1;i<=6;i++) {
            final int id=i;
            results.add(pool.submit(()->{Thread.sleep(100); return "Task-"+id+" by "+Thread.currentThread().getName();}));
        }
        for (Future<String> f : results) System.out.println(f.get());
        pool.shutdown(); pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("All tasks completed");
    }
}`,

'p-m3-l1': `import java.util.*;
import java.util.function.*;
public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(Arrays.asList("Charlie","Alice","Bob","Diana"));
        names.sort((a,b) -> a.compareTo(b));
        System.out.println("Sorted: " + names);
        Function<String,Integer> len = s -> s.length();
        Predicate<String> longName   = s -> s.length() > 4;
        Consumer<String>  print      = s -> System.out.println(">> "+s);
        Supplier<String>  greeting   = () -> "Hello, World!";
        names.stream().filter(longName).map(s->s+"("+len.apply(s)+")").forEach(print);
        System.out.println(greeting.get());
    }
}`,

'p-m3-l2': `import java.util.*;
import java.util.stream.*;
public class Main {
    record Product(String name, String category, double price) {}
    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Laptop","Electronics",999.99), new Product("Phone","Electronics",599.99),
            new Product("Desk","Furniture",299.99), new Product("Chair","Furniture",199.99),
            new Product("Mouse","Electronics",29.99)
        );
        products.stream()
            .filter(p -> p.category().equals("Electronics") && p.price() > 100)
            .sorted(Comparator.comparingDouble(Product::price).reversed())
            .map(p -> p.name()+": $"+p.price())
            .forEach(System.out::println);
        double avg = products.stream().mapToDouble(Product::price).average().orElse(0);
        System.out.printf("Average: $%.2f%n", avg);
    }
}`,

'p-m3-l3': `import java.util.*;
import java.util.stream.*;
public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1,2,3,4,5,6,7,8,9,10);
        int sumSquaresEvens = numbers.stream().filter(n->n%2==0).mapToInt(n->n*n).sum();
        System.out.println("Sum squares evens: " + sumSquaresEvens);
        Optional<Integer> product = numbers.stream().filter(n->n<=5).reduce((a,b)->a*b);
        System.out.println("Product 1-5: " + product.orElse(0));
        String sentence = Stream.of("Java","Streams","are","powerful")
            .map(String::toUpperCase).collect(Collectors.joining(" "));
        System.out.println(sentence);
        List<Integer> flat = List.of(List.of(1,2),List.of(3,4),List.of(5,6))
            .stream().flatMap(Collection::stream).collect(Collectors.toList());
        System.out.println("Flat: " + flat);
    }
}`,

'p-m3-l4': `import java.util.*;
import java.util.stream.*;
public class Main {
    record Employee(String name, String dept, int salary) {}
    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("Alice","Engineering",95000), new Employee("Bob","Engineering",85000),
            new Employee("Carol","Marketing",75000), new Employee("Dave","Marketing",80000),
            new Employee("Eve","HR",70000)
        );
        Map<String,Double> avg   = employees.stream().collect(Collectors.groupingBy(Employee::dept, Collectors.averagingInt(Employee::salary)));
        Map<String,Long>   count = employees.stream().collect(Collectors.groupingBy(Employee::dept, Collectors.counting()));
        String names = employees.stream().map(Employee::name).collect(Collectors.joining(", "));
        System.out.println("All: " + names);
        avg.forEach((d,a) -> System.out.printf("%s: %d employees, avg $%.0f%n", d, count.get(d), a));
    }
}`,

'p-m4-l1': `import java.util.*;
public class Main {
    static Optional<String> findUser(int id) {
        return Optional.ofNullable(Map.of(1,"Alice",2,"Bob",3,"Charlie").get(id));
    }
    public static void main(String[] args) {
        Optional<String> user = findUser(1);
        System.out.println("Present: " + user.isPresent() + ", Value: " + user.get());
        Optional<String> missing = findUser(99);
        System.out.println("Empty: " + missing.isEmpty());
        System.out.println("OrElse: "    + missing.orElse("Guest"));
        System.out.println("OrElseGet: " + missing.orElseGet(() -> "Default"));
        findUser(2).map(String::toUpperCase).filter(s->s.length()>3)
            .ifPresent(s -> System.out.println("Found: " + s));
    }
}`,

'p-m4-l2': `import java.util.*;
public class Main {
    record Address(String street, String city) {}
    record User(String name, Optional<Address> address) {}
    static Optional<User> findUser(String name) {
        return switch(name) {
            case "Alice" -> Optional.of(new User("Alice", Optional.of(new Address("Main St","Springfield"))));
            case "Bob"   -> Optional.of(new User("Bob",   Optional.empty()));
            default      -> Optional.empty();
        };
    }
    static String getCity(String userName) {
        return findUser(userName).flatMap(User::address).map(Address::city).orElse("Unknown");
    }
    public static void main(String[] args) {
        System.out.println("Alice: " + getCity("Alice"));
        System.out.println("Bob:   " + getCity("Bob"));
        System.out.println("Carol: " + getCity("Carol"));
    }
}`,

'p-m4-l3': `import java.util.function.*;
import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<Integer> nums = Arrays.asList(1,2,3,4,5,6,7,8,9,10);
        Predicate<Integer> isEven = n -> n%2==0;
        Predicate<Integer> isBig  = n -> n>5;
        Function<Integer,String> label = n -> "num:"+n;
        List<Integer> result = new ArrayList<>();
        for (int n : nums) if (isEven.and(isBig).test(n)) result.add(n);
        System.out.println("Even & >5: " + result);
        result.stream().map(label).forEach(System.out::println);
        UnaryOperator<String> shout = s -> s.toUpperCase()+"!";
        BinaryOperator<Integer> add = Integer::sum;
        System.out.println(shout.apply("hello"));
        System.out.println(add.apply(3, 4));
    }
}`,

'p-m4-l4': `import java.util.*;
import java.util.function.*;
import java.util.stream.*;
public class Main {
    static void printLine(String s) { System.out.println(">> "+s); }
    static int byLength(String a, String b) { return Integer.compare(a.length(), b.length()); }
    public static void main(String[] args) {
        List<String> words = Arrays.asList("banana","apple","cherry","date");
        System.out.println("-- static ref --");
        words.forEach(Main::printLine);
        System.out.println("-- arbitrary instance ref --");
        words.stream().map(String::toUpperCase).forEach(System.out::println);
        System.out.println("-- sort by static method --");
        words.stream().sorted(Main::byLength).forEach(System.out::println);
        System.out.println("-- constructor ref --");
        Function<String,StringBuilder> f = StringBuilder::new;
        System.out.println(f.apply("Hello").append(" World"));
    }
}`,

'p-m5-l1': `public class Main {
    static class User { String name,email; User(String n,String e){name=n;email=e;} }
    static class UserRepository { void save(User u) { System.out.println("DB: saved "+u.name); } }
    static class UserSerializer  { String toJson(User u) { return "{\"name\":\""+u.name+"\"}"; } }
    static class EmailService    { void send(User u,String msg) { System.out.println("Email to "+u.email+": "+msg); } }
    public static void main(String[] args) {
        User user = new User("Alice","alice@example.com");
        new UserRepository().save(user);
        System.out.println(new UserSerializer().toJson(user));
        new EmailService().send(user, "Welcome!");
    }
}`,

'p-m5-l2': `public class Main {
    interface Discount { double apply(double price); }
    static class Percentage implements Discount { double pct; Percentage(double p){pct=p;} public double apply(double price){return price*(1-pct/100);} }
    static class Fixed      implements Discount { double amt; Fixed(double a){amt=a;}       public double apply(double price){return Math.max(0,price-amt);} }
    static class BuyOneGetOne implements Discount { public double apply(double price){return price/2;} }
    static class PriceCalc { double calc(double price, Discount d) { return d.apply(price); } }
    public static void main(String[] args) {
        PriceCalc c = new PriceCalc(); double price = 100.0;
        System.out.printf("Original: $%.2f%n", price);
        System.out.printf("20%% off:  $%.2f%n", c.calc(price, new Percentage(20)));
        System.out.printf("$15 off:  $%.2f%n", c.calc(price, new Fixed(15)));
        System.out.printf("BOGO:     $%.2f%n", c.calc(price, new BuyOneGetOne()));
    }
}`,

'p-m5-l3': `public class Main {
    interface Shape { int area(); }
    static class GoodRect   implements Shape { int w,h; GoodRect(int w,int h){this.w=w;this.h=h;} public int area(){return w*h;}      public String toString(){return "Rect("+w+"x"+h+")";} }
    static class GoodSquare implements Shape { int s;   GoodSquare(int s){this.s=s;}              public int area(){return s*s;}       public String toString(){return "Square("+s+")";} }
    static void printArea(Shape s) { System.out.println(s+" area="+s.area()); }
    public static void main(String[] args) {
        for (Shape s : new Shape[]{new GoodRect(4,5), new GoodSquare(4), new GoodRect(3,7)})
            printArea(s);
    }
}`,

'p-m5-l4': `public class Main {
    interface Printable { void print(); }
    interface Scannable { void scan(); }
    static class BasicPrinter      implements Printable { public void print() { System.out.println("Printing..."); } }
    static class MultifunctionDevice implements Printable, Scannable {
        public void print() { System.out.println("MFD: Printing"); }
        public void scan()  { System.out.println("MFD: Scanning"); }
    }
    interface MessageSender { void send(String msg); }
    static class EmailSender implements MessageSender { public void send(String m) { System.out.println("Email: "+m); } }
    static class SmsSender   implements MessageSender { public void send(String m) { System.out.println("SMS: "+m); } }
    static class NotificationService {
        private final MessageSender sender;
        NotificationService(MessageSender s) { sender=s; }
        void notify(String msg) { sender.send(msg); }
    }
    public static void main(String[] args) {
        new NotificationService(new EmailSender()).notify("Hello via email");
        new NotificationService(new SmsSender()).notify("Hello via SMS");
    }
}`,

'p-m6-l1': `public class Main {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.println("Java:       " + System.getProperty("java.version"));
        System.out.println("JVM:        " + System.getProperty("java.vm.name"));
        System.out.println("OS:         " + System.getProperty("os.name"));
        System.out.println("Processors: " + rt.availableProcessors());
        System.out.printf ("Max memory: %.1f MB%n", rt.maxMemory()/1e6);
        Class<?> cls = String.class;
        System.out.println("Class:      " + cls.getName());
        System.out.println("Superclass: " + cls.getSuperclass().getName());
        System.out.println("Methods:    " + cls.getMethods().length);
    }
}`,

'p-m6-l2': `public class Main {
    static class Node { int v; Node next; Node(int v){this.v=v;} }
    static int factorial(int n) { if (n<=1) return 1; return n*factorial(n-1); }
    public static void main(String[] args) {
        Node head = new Node(1); head.next=new Node(2); head.next.next=new Node(3);
        System.out.println("Stack: factorial(5) = " + factorial(5));
        System.out.print("Heap list: ");
        for (Node n=head; n!=null; n=n.next) System.out.print(n.v+" ");
        System.out.println();
        Runtime rt = Runtime.getRuntime();
        System.out.printf("Heap used: %.2f MB%n", (rt.totalMemory()-rt.freeMemory())/1e6);
    }
}`,

'p-m6-l3': `public class Main {
    static class HeavyObject { byte[] data; String name; HeavyObject(String n,int s){name=n;data=new byte[s];System.out.println("Created: "+n);} }
    public static void main(String[] args) throws Exception {
        Runtime rt = Runtime.getRuntime();
        System.out.printf("Before: %.1f MB%n",(rt.totalMemory()-rt.freeMemory())/1e6);
        for (int i=0;i<5;i++) new HeavyObject("Obj-"+i, 512*1024);
        System.out.printf("After alloc: %.1f MB%n",(rt.totalMemory()-rt.freeMemory())/1e6);
        System.gc(); Thread.sleep(100);
        System.out.printf("After GC: %.1f MB%n",(rt.totalMemory()-rt.freeMemory())/1e6);
    }
}`,

'p-m6-l4': `public class Main {
    static volatile boolean running = true;
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            int count = 0;
            while (running) { count++; if (count>=3_000_000) break; }
            System.out.println("Worker stopped at " + count);
        });
        worker.start();
        Thread.sleep(50);
        System.out.println("Main: stopping...");
        running = false;
        worker.join();
        System.out.println("Done - volatile ensures visibility across threads");
    }
}`,

'p-m7-l1': `public class Main {
    static class StringUtils {
        static String reverse(String s) { if(s==null) throw new IllegalArgumentException("null"); return new StringBuilder(s).reverse().toString(); }
        static boolean isPalindrome(String s) { String c=s.toLowerCase().replaceAll("[^a-z0-9]",""); return c.equals(reverse(c)); }
        static int wordCount(String s) { if(s==null||s.isBlank()) return 0; return s.trim().split("\\s+").length; }
    }
    public static void main(String[] args) {
        System.out.println(StringUtils.reverse("hello"));
        System.out.println(StringUtils.isPalindrome("racecar"));
        System.out.println(StringUtils.isPalindrome("A man a plan a canal Panama"));
        System.out.println(StringUtils.wordCount("  hello world  "));
        try { StringUtils.reverse(null); }
        catch (IllegalArgumentException e) { System.out.println("Caught: " + e.getMessage()); }
    }
}`,

'p-m7-l2': `public class Main {
    static class Calculator {
        int add(int a, int b) { return a+b; }
        int divide(int a, int b) { if(b==0) throw new ArithmeticException("div by zero"); return a/b; }
    }
    static void check(boolean pass, String label) { System.out.printf("[%s] %s%n", pass?"PASS":"FAIL", label); }
    public static void main(String[] args) {
        Calculator c = new Calculator();
        check(c.add(2,3)==5,      "add(2,3)==5");
        check(c.add(-1,1)==0,     "add(-1,1)==0");
        check(c.divide(9,3)==3,   "divide(9,3)==3");
        try { c.divide(1,0); check(false,"expected exception"); }
        catch (ArithmeticException e) { check(true, "divide by zero throws"); }
    }
}`,

'p-m7-l3': `public class Main {
    static class LifecycleDemo {
        String resource;
        void beforeAll()  { System.out.println("[BeforeAll]  DB opened"); }
        void afterAll()   { System.out.println("[AfterAll]   DB closed"); }
        void beforeEach(String n) { resource="Res-"+n; System.out.println("[BeforeEach] "+resource); }
        void afterEach()  { System.out.println("[AfterEach]  done\n"); }
        void runTest(String name, Runnable t) {
            beforeEach(name);
            try { t.run(); System.out.println("[PASS] "+name); }
            catch (Exception e) { System.out.println("[FAIL] "+name+": "+e.getMessage()); }
            afterEach();
        }
    }
    public static void main(String[] args) {
        LifecycleDemo lc = new LifecycleDemo();
        lc.beforeAll();
        lc.runTest("save",   () -> System.out.println("  saving..."));
        lc.runTest("load",   () -> System.out.println("  loading..."));
        lc.runTest("delete", () -> System.out.println("  deleting..."));
        lc.afterAll();
    }
}`,

'p-m7-l4': `import java.util.*;
public class Main {
    interface UserRepository { Optional<String> findById(int id); void save(String u); }
    static class UserService {
        private final UserRepository repo;
        UserService(UserRepository r) { repo=r; }
        String displayName(int id) { return repo.findById(id).map(String::toUpperCase).orElse("GUEST"); }
        void create(String name) {
            if (name==null||name.isBlank()) throw new IllegalArgumentException("Name required");
            repo.save(name);
        }
    }
    public static void main(String[] args) {
        UserRepository mock = new UserRepository() {
            Map<Integer,String> data = Map.of(1,"alice",2,"bob");
            public Optional<String> findById(int id) { return Optional.ofNullable(data.get(id)); }
            public void save(String u) { System.out.println("Mock saved: "+u); }
        };
        UserService s = new UserService(mock);
        System.out.println(s.displayName(1));
        System.out.println(s.displayName(99));
        s.create("charlie");
        try { s.create(""); } catch (IllegalArgumentException e) { System.out.println("Caught: "+e.getMessage()); }
    }
}`,

'p-m8-l1': `import java.util.*;
public class Main {
    static class User { int id; String name; User(int id,String n){this.id=id;name=n;} public String toString(){return "{id:"+id+",name:"+name+"}";} }
    static List<User> db = new ArrayList<>(Arrays.asList(new User(1,"Alice"),new User(2,"Bob")));
    static void GET(int id) { db.stream().filter(u->u.id==id).findFirst().ifPresentOrElse(u->System.out.println("200: "+u),()->System.out.println("404 Not Found")); }
    static void POST(String name) { User u=new User(db.stream().mapToInt(u2->u2.id).max().orElse(0)+1,name); db.add(u); System.out.println("201: "+u); }
    static void DELETE(int id) { System.out.println(db.removeIf(u->u.id==id)?"204 No Content":"404 Not Found"); }
    public static void main(String[] args) {
        GET(1); GET(99);
        POST("Carol");
        DELETE(2);
        System.out.println("All: "+db);
    }
}`,

'p-m8-l2': `public class Main {
    interface Repository<T> { void save(T item); java.util.List<T> findAll(); }
    static class InMemoryRepo<T> implements Repository<T> {
        java.util.List<T> store=new java.util.ArrayList<>();
        public void save(T item){store.add(item);System.out.println("Saved: "+item);}
        public java.util.List<T> findAll(){return java.util.Collections.unmodifiableList(store);}
    }
    record Product(String name, double price) {}
    static class ProductService {
        Repository<Product> repo; ProductService(Repository<Product> r){repo=r;}
        void add(String name,double price){repo.save(new Product(name,price));}
        void list(){repo.findAll().forEach(p->System.out.println("  "+p.name()+": $"+p.price()));}
    }
    public static void main(String[] args) {
        ProductService s = new ProductService(new InMemoryRepo<>());
        s.add("Laptop",999.99); s.add("Mouse",29.99);
        System.out.println("Catalog:"); s.list();
    }
}`,

'p-m8-l3': `import java.util.*;
public class Main {
    record User(int id, String name, String role) {}
    static class UserController {
        List<User> users=new ArrayList<>(List.of(new User(1,"Alice","admin"),new User(2,"Bob","user")));
        String getAll()          { return "200: "+users; }
        String getById(int id)   { return users.stream().filter(u->u.id()==id).findFirst().map(u->"200: "+u).orElse("404 Not Found"); }
        String create(String n,String r){ int newId=users.stream().mapToInt(User::id).max().orElse(0)+1; User u=new User(newId,n,r); users.add(u); return "201: "+u; }
        String delete(int id)    { return users.removeIf(u->u.id()==id)?"204 No Content":"404 Not Found"; }
    }
    public static void main(String[] args) {
        UserController c=new UserController();
        System.out.println(c.getAll());
        System.out.println(c.getById(2));
        System.out.println(c.create("Carol","user"));
        System.out.println(c.delete(1));
        System.out.println(c.getById(1));
    }
}`,

'p-m8-l4': `import java.util.*;
public class Main {
    static class ResponseEntity<T> {
        final int status; final T body; final Map<String,String> headers;
        ResponseEntity(int s,T b,Map<String,String> h){status=s;body=b;headers=h;}
        static <T> ResponseEntity<T> ok(T b)         {return new ResponseEntity<>(200,b,new HashMap<>());}
        static <T> ResponseEntity<T> created(T b)    {return new ResponseEntity<>(201,b,new HashMap<>());}
        static <T> ResponseEntity<T> notFound()      {return new ResponseEntity<>(404,null,new HashMap<>());}
        static <T> ResponseEntity<T> badRequest(T b) {return new ResponseEntity<>(400,b,new HashMap<>());}
        ResponseEntity<T> header(String k,String v)  {headers.put(k,v); return this;}
        public String toString() { return "HTTP "+status+(body!=null?"\n  Body: "+body:"")+(headers.isEmpty()?"":" "+headers); }
    }
    record User(int id, String name) {}
    static ResponseEntity<?> getUser(int id) {
        if (id<=0) return ResponseEntity.badRequest("id must be positive");
        if (id==99) return ResponseEntity.notFound();
        return ResponseEntity.ok(new User(id,"User-"+id));
    }
    public static void main(String[] args) {
        System.out.println(getUser(1));
        System.out.println(getUser(99));
        System.out.println(getUser(-1));
        System.out.println(ResponseEntity.created(new User(5,"New")).header("Location","/api/users/5"));
    }
}`,
};

/* ════════════════════════════════════════════════════════════
   LESSON TO-DO LISTS
════════════════════════════════════════════════════════════ */
const LESSON_TODOS = {
  /* ── BEGINNER ── */
  'b-l1': [
    'Run the Hello World program and confirm the output',
    'Change the message to print your own name',
    'Add a second println with a different message',
    'Identify and explain every token in the main method signature',
  ],
  'b-l2': [
    'Declare one variable of each primitive type (int, long, double, boolean, char)',
    'Print the result of integer division vs double division',
    'Convert a double to int using casting and observe the truncation',
    'Swap two int variables without using a temporary variable',
  ],
  'b-l3': [
    'Calculate area and perimeter of a rectangle using operators',
    'Use % to determine if a number is odd or even',
    'Demonstrate short-circuit evaluation with && and ||',
    'Rewrite an expression using compound assignment operators (+=, *=)',
  ],
  'b-m1-l4': [
    'Read the user\'s name with Scanner and print a greeting',
    'Read two integers and print their sum, difference, and product',
    'Convert a Celsius temperature entered by the user to Fahrenheit',
    'Handle InputMismatchException when non-integer input is given',
  ],
  'b-m2-l1': [
    'Classify a grade (A/B/C/D/F) from a numeric score using if-else',
    'Determine the season from a month number using nested if-else',
    'Rewrite a simple if-else as a ternary expression',
    'Combine two conditions with && and || in one if statement',
  ],
  'b-m2-l2': [
    'Build a simple calculator using switch on an operator character',
    'Convert a day number (1-7) to a day name with switch',
    'Use enhanced switch to return a value without break statements',
    'Add a default case that prints an error for invalid input',
  ],
  'b-m2-l3': [
    'Print 1 to 10 using a while loop',
    'Write a loop that keeps asking for input until the user types "quit"',
    'Use a do-while to ensure the body runs at least once',
    'Find the first power of 2 that exceeds 1000',
  ],
  'b-m2-l4': [
    'Print a multiplication table for a given number using a for loop',
    'Sum all even numbers from 1 to 100',
    'Use a for-each loop to iterate over a String array',
    'Use nested for loops to print a right-triangle of asterisks',
  ],
  'b-m3-l1': [
    'Create an int array and fill it with values from 1 to 10',
    'Find the minimum and maximum element in an array',
    'Reverse an array in-place without creating a new one',
    'Count how many times a specific value appears in an array',
  ],
  'b-m3-l2': [
    'Create and initialise a 3x3 int matrix with values 1-9',
    'Add two 2x2 matrices element-by-element',
    'Transpose a matrix by swapping rows and columns',
    'Print a 2D array in a nicely formatted grid',
  ],
  'b-m3-l3': [
    'Count the number of vowels in a user-entered string',
    'Reverse a string without using StringBuilder',
    'Check if two strings are anagrams (same letters, different order)',
    'Count the number of words in a sentence',
  ],
  'b-m3-l4': [
    'Build a sentence word by word using StringBuilder.append()',
    'Reverse a string with StringBuilder.reverse()',
    'Join an array of values into a CSV line with StringBuilder',
    'Observe the performance difference between += concatenation and StringBuilder in a loop',
  ],
  'b-m4-l1': [
    'Write a method that checks if a number is prime',
    'Write an overloaded add() that handles 2 or 3 int arguments',
    'Create a method that returns the factorial of n',
    'Refactor repeated code from earlier into a reusable helper method',
  ],
  'b-m4-l2': [
    'Write a method that returns the largest of three integers',
    'Create a method that validates an email and returns true/false',
    'Write a method that converts Celsius to Fahrenheit and returns the value',
    'Return multiple related values from a method using an array',
  ],
  'b-m4-l3': [
    'Implement power(base, exp) recursively',
    'Write a recursive method that sums the digits of an integer',
    'Trace the call stack of factorial(4) step by step on paper',
    'Identify the base case and recursive case in each example',
  ],
  'b-m4-l4': [
    'Show the difference between a local variable and an instance variable',
    'Demonstrate that a variable declared inside an if block is not visible outside',
    'Show that a method receives a copy of a primitive (pass-by-value)',
    'Use a static variable to count how many times a method is called',
  ],
  'b-m5-l1': [
    'Create a Dog class with name, breed, and age fields',
    'Add speak() and toString() methods to Dog',
    'Instantiate three Dog objects and call their methods',
    'Add a static counter that tracks how many Dog objects exist',
  ],
  'b-m5-l2': [
    'Add a no-arg constructor that sets sensible default values',
    'Create an overloaded constructor that takes all fields as parameters',
    'Chain constructors using this() to avoid duplicate initialisation code',
    'Verify that two objects are independent by modifying one and checking the other',
  ],
  'b-m5-l3': [
    'Make all fields private and generate getters and setters',
    'Add validation in a setter so age cannot be set to a negative value',
    'Show that invalid state is prevented by the setter',
    'Return this from setters to enable fluent chaining',
  ],
  'b-m5-l4': [
    'Create a MathUtils class with static utility methods (isPrime, factorial)',
    'Add a private static counter that increments each time an object is created',
    'Show that the static field is shared across all instances',
    'Write a static factory method that returns a new instance',
  ],
  'b-m6-l1': [
    'Create an Animal superclass and Dog/Cat subclasses using extends',
    'Override makeSound() in each subclass',
    'Create an Animal[] and call makeSound() on each element polymorphically',
    'Use super() to call the parent constructor from each subclass',
  ],
  'b-m6-l2': [
    'Demonstrate that the JVM calls the subclass method at runtime',
    'Create a Shape hierarchy (Circle, Rectangle) with an area() method',
    'Calculate the total area of a mixed Shape array',
    'Safely cast a superclass reference to a subclass after instanceof check',
  ],
  'b-m6-l3': [
    'Define a Sortable interface with a compareTo() method',
    'Implement it in two unrelated classes',
    'Sort an array of objects using your Sortable interface',
    'Add a default method to the interface without breaking implementations',
  ],
  'b-m6-l4': [
    'Create an abstract Vehicle with an abstract fuelUp() method',
    'Write two concrete subclasses that implement fuelUp() differently',
    'Try to instantiate the abstract class and observe the compile error',
    'Combine abstract and concrete methods in the abstract class',
  ],
  'b-m7-l1': [
    'Wrap integer parsing in try-catch to handle NumberFormatException',
    'Create a custom checked exception class',
    'Throw and catch your custom exception',
    'Add a finally block that always prints "Done" regardless of exceptions',
  ],
  'b-m7-l2': [
    'Use ArrayList to store names, then iterate and print each one',
    'Build a character frequency map with HashMap',
    'Remove all duplicates from a list by copying it into a HashSet',
    'Sort an ArrayList of strings alphabetically with Collections.sort()',
  ],
  'b-m7-l3': [
    'Create a generic Pair<A, B> class that holds two values of any type',
    'Write a generic method that returns the maximum of two Comparable items',
    'Use a bounded type parameter (<T extends Number>) in a method',
    'Instantiate your Pair with different type combinations',
  ],
  'b-m7-l4': [
    'Write text to a file using FileWriter/PrintWriter',
    'Read it back line by line with BufferedReader',
    'Append a new line to the existing file',
    'Gracefully handle FileNotFoundException with a try-catch',
  ],
  'b-m8-l1': [
    'Define a Color enum with RED, GREEN, BLUE constants',
    'Use your enum in a switch statement',
    'Add a hexCode field and constructor to the enum',
    'Iterate over all values with Color.values() and print each one',
  ],
  'b-m8-l2': [
    'Create a static nested Node class inside a LinkedList implementation',
    'Create an inner class that reads an outer class field',
    'Use an anonymous class to implement Runnable inline',
    'Rewrite the anonymous class as a lambda and compare',
  ],
  'b-m8-l3': [
    'Replace an anonymous Runnable with a lambda expression',
    'Sort a list of strings by length using a lambda Comparator',
    'Use List.forEach() with a lambda to print each element',
    'Store a lambda in a variable of a functional interface type',
  ],
  'b-m8-l4': [
    'Create a class with three overloaded constructors chained with this()',
    'Use this.field to disambiguate when a parameter shares a field name',
    'Trace the constructor delegation chain step by step',
    'Pass this as an argument to another method',
  ],

  /* ── INTERMEDIATE ── */
  'i-l1': [
    'Extend Animal with a Dog class that adds a breed field',
    'Call the parent constructor with super(name) from Dog',
    'Override speak() and call super.speak() within it',
    'Create a 3-level hierarchy (Animal > Dog > Poodle) and test polymorphism',
  ],
  'i-l2': [
    'Override toString(), equals(), and hashCode() in a custom class',
    'Add @Override and intentionally misspell the method name to see the compile error',
    'Show runtime polymorphism: call an overridden method via a superclass reference',
    'Demonstrate calling super.method() from inside an overriding method',
  ],
  'i-l3': [
    'Design an abstract TemplateMethod class with a concrete and abstract method',
    'Implement two concrete subclasses with different abstract method behaviour',
    'Confirm you cannot instantiate the abstract class directly',
    'Mix abstract and concrete methods in one abstract class',
  ],
  'i-m1-l4': [
    'Use instanceof before a cast to prevent ClassCastException',
    'Write a method that handles Dog and Cat differently using instanceof',
    'Remove the instanceof guard and observe the ClassCastException at runtime',
    'Refactor using an abstract method so instanceof is no longer needed',
  ],
  'i-m2-l1': [
    'Create an interface with two abstract methods and implement it in three classes',
    'Use the interface type as a parameter in a utility method',
    'Add a static factory method to the interface',
    'Implement two unrelated interfaces in a single class',
  ],
  'i-m2-l2': [
    'Add a default method to an existing interface and verify no implementations break',
    'Override the default method in one class but leave it as-is in another',
    'Resolve a diamond-problem conflict by explicitly overriding the default',
    'Use an interface with only default methods as a mixin capability',
  ],
  'i-m2-l3': [
    'Implement three interfaces in one class',
    'Use each interface type to invoke only its relevant methods',
    'Create a naming conflict between two interface methods and resolve it',
    'Design a role system (Readable, Writable, Executable) using interface composition',
  ],
  'i-m2-l4': [
    'Annotate your interface with @FunctionalInterface and confirm it enforces one abstract method',
    'Assign a lambda expression to your functional interface variable',
    'Pass the functional interface as a method parameter',
    'Compose two functional interfaces with andThen()',
  ],
  'i-m3-l1': [
    'Wrap risky code in try-catch and confirm it handles the exception gracefully',
    'Add a finally block and confirm it always runs',
    'Demonstrate that statements after the exception are skipped',
    'Chain try-catch-finally blocks for multiple risky operations',
  ],
  'i-m3-l2': [
    'Create a checked custom exception that extends Exception',
    'Create an unchecked custom exception that extends RuntimeException',
    'Add an extra field (e.g., error code) to your exception class',
    'Throw and catch both exception types in a realistic scenario',
  ],
  'i-m3-l3': [
    'Write code that can throw three different exception types',
    'Handle each with its own catch block in priority order',
    'Use multi-catch syntax for two exceptions that share the same handling logic',
    'Print the full stack trace with e.printStackTrace() in a catch block',
  ],
  'i-m3-l4': [
    'Implement AutoCloseable in a custom resource class',
    'Use it in try-with-resources and verify close() is called automatically',
    'Throw an exception inside the try block and verify the resource is still closed',
    'Open two resources in one try-with-resources statement',
  ],
  'i-m4-l1': [
    'Add, get, set (by index), and remove elements in an ArrayList',
    'Sort an ArrayList using a custom Comparator',
    'Extract a subList and modify it to see how it affects the original',
    'Convert an ArrayList to an array and back',
  ],
  'i-m4-l2': [
    'Use LinkedList as a stack: push, peek, pop',
    'Use LinkedList as a queue: offer, peek, poll',
    'Remove duplicate elements from a LinkedList',
    'Iterate the LinkedList using both for-each and an Iterator',
  ],
  'i-m4-l3': [
    'Build a word-frequency counter with a HashMap',
    'Use getOrDefault() for safe access and computeIfAbsent() for lazy init',
    'Iterate over entrySet(), keySet(), and values() separately',
    'Merge two maps, summing values for shared keys',
  ],
  'i-m4-l4': [
    'Find the union and intersection of two HashSets',
    'Use TreeSet to get unique, sorted elements',
    'Convert a List with duplicates to a Set, then back to a List',
    'Check membership in a HashSet vs ArrayList for 100,000 items',
  ],
  'i-m5-l1': [
    'Create a generic Stack<T> class with push, pop, and peek methods',
    'Use it with String, Integer, and a custom type',
    'Try to add the wrong type and observe the compile-time error',
    'Compare your generic stack to a raw Object-based version',
  ],
  'i-m5-l2': [
    'Write a generic method that swaps two elements in an array',
    'Write a generic method to find the index of an item in a list',
    'Use type inference at the call site without explicit <Type>',
    'Create a generic method that prints any array type',
  ],
  'i-m5-l3': [
    'Write a generic sum() method bounded to Number types',
    'Write a generic findMin() method bounded to Comparable types',
    'Apply multiple bounds: <T extends Comparable<T> & Cloneable>',
    'Test your bounded methods with Integer, Double, and String',
  ],
  'i-m5-l4': [
    'Write a method that reads from List<? extends Number> (upper bounded)',
    'Write a method that adds integers to List<? super Integer> (lower bounded)',
    'Apply the PECS principle to a real copy() method',
    'Show that List<?> rejects add() but accepts get()',
  ],
  'i-m6-l1': [
    'Read a text file line by line and count lines, words, and characters',
    'Search the file for a specific keyword and print matching lines',
    'Read a simple CSV file and map each row to a plain object',
    'Handle FileNotFoundException gracefully with a user-friendly message',
  ],
  'i-m6-l2': [
    'Write a list of strings to a file, one per line',
    'Append extra lines to the existing file by opening it in append mode',
    'Use printf() to write formatted (aligned) output to a file',
    'Verify the difference between overwrite and append mode',
  ],
  'i-m6-l3': [
    'Read a large file efficiently using BufferedReader',
    'Write 10,000 lines efficiently using BufferedWriter',
    'Copy a file using buffered I/O: read line, write line',
    'Measure and compare performance vs unbuffered FileReader/FileWriter',
  ],
  'i-m6-l4': [
    'Mark a sensitive field as transient and verify it is null after deserialisation',
    'Serialise an object to a file and deserialise it back',
    'Change serialVersionUID and observe the InvalidClassException',
    'Explain why transient fields and serialVersionUID matter for versioning',
  ],
  'i-m7-l1': [
    'Define an enum for a domain concept (e.g., Status, Direction)',
    'Use the enum in a switch statement',
    'Call values() to iterate over all constants and print each one',
    'Use name() to get the string name and ordinal() for its position',
  ],
  'i-m7-l2': [
    'Add a field and constructor to the enum (e.g., a display label)',
    'Add a method that computes something using the field',
    'Model planets with mass/radius fields and compute surface gravity',
    'Use the field value in a calculation rather than a switch',
  ],
  'i-m7-l3': [
    'Add an abstract method to the enum',
    'Implement it differently in each constant (strategy pattern)',
    'Call the abstract method polymorphically via an enum variable',
    'Compare this approach to separate class implementations',
  ],
  'i-m7-l4': [
    'Create an EnumSet with a subset of permission constants',
    'Use EnumSet.allOf() and EnumSet.noneOf()',
    'Create an EnumMap that associates data with each enum constant',
    'Iterate the EnumMap with forEach and print key-value pairs',
  ],
  'i-m8-l1': [
    'Implement factorial(n) recursively',
    'Implement sumDigits(n) that adds each digit recursively',
    'Add a base case that prevents infinite recursion',
    'Trace the call stack of factorial(4) step by step',
  ],
  'i-m8-l2': [
    'Implement naive recursive Fibonacci and time it for n=35',
    'Add memoisation and compare how much faster it is',
    'Implement iterative Fibonacci and compare all three approaches',
    'Find the first Fibonacci number greater than one million',
  ],
  'i-m8-l3': [
    'Implement recursive binary search with low/high parameters',
    'Verify it returns -1 for a value not in the array',
    'Count the number of recursive calls and compare to linear search',
    'Test on arrays of size 10, 100, and 1,000',
  ],
  'i-m8-l4': [
    'Solve Tower of Hanoi for 3 disks and list every move',
    'Verify the move count equals 2^n - 1',
    'Solve for 4 disks and confirm the count formula holds',
    'Modify the program to display the state of all three pegs after each move',
  ],

  /* ── PROFESSIONAL ── */
  'p-l1': [
    'Implement a Singleton with lazy initialisation',
    'Add double-checked locking with volatile to make it thread-safe',
    'Obtain the instance twice and verify both references are identical with ==',
    'Explain why a simple non-volatile lazy Singleton is broken under concurrency',
  ],
  'p-l2': [
    'Create a ShapeFactory that returns different Shape objects by type name',
    'Use a switch expression in the factory to dispatch creation',
    'Return all shapes through a common Shape interface',
    'Add a Triangle type without modifying the existing factory callers',
  ],
  'p-l3': [
    'Define Subject (EventBus) and Observer interfaces',
    'Maintain a list of observers and notify all of them on publish',
    'Implement three distinct observers (Logger, Security, Email)',
    'Subscribe/unsubscribe dynamically and verify the correct observers fire',
  ],
  'p-m1-l4': [
    'Implement Builder for a complex object (e.g. HttpRequest or Query)',
    'Make each builder method return this for fluent chaining',
    'Add validation inside build() and throw if required fields are missing',
    'Compare readability to a 6-argument constructor',
  ],
  'p-m2-l1': [
    'Create a thread using a lambda and start it',
    'Create a second thread using a named class implementing Runnable',
    'Use join() to wait for both threads before printing "Done"',
    'Print the current thread name inside each thread',
  ],
  'p-m2-l2': [
    'Submit a Callable to an ExecutorService and retrieve the result with Future.get()',
    'Submit two tasks simultaneously and collect both Future results',
    'Catch ExecutionException when the Callable throws an exception',
    'Use timeout in Future.get(timeout, unit) to avoid hanging forever',
  ],
  'p-m2-l3': [
    'Demonstrate a race condition on an unsynchronised counter with 10 threads',
    'Fix the counter with synchronized methods and confirm the result is correct',
    'Replace synchronized with AtomicInteger and compare',
    'Explain when a synchronized block is preferred over a synchronized method',
  ],
  'p-m2-l4': [
    'Create a fixed thread pool and submit 6 tasks',
    'Collect all Future results and print them',
    'Use invokeAll() to block until all tasks finish',
    'Call shutdown() then awaitTermination() for clean shutdown',
  ],
  'p-m3-l1': [
    'Replace an anonymous Comparator class with a lambda',
    'Store a lambda in a Predicate, Function, Consumer, and Supplier variable',
    'Capture an effectively-final variable from the enclosing scope in a lambda',
    'Compose two Predicates with and() / or() / negate()',
  ],
  'p-m3-l2': [
    'Build a stream pipeline with at least 3 intermediate operations',
    'Use peek() to inspect elements between operations without changing them',
    'Collect results into a List, a Set, and a Map',
    'Explain why streams are lazy and when terminal operations trigger evaluation',
  ],
  'p-m3-l3': [
    'Filter a list to even numbers, map to squares, and reduce to their sum',
    'Use reduce() with an identity value and without one',
    'Chain filter, map, and reduce in a single stream pipeline',
    'Use flatMap() to flatten a list of lists into one list',
  ],
  'p-m3-l4': [
    'Group employees by department with Collectors.groupingBy()',
    'Count items per group with downstream Collectors.counting()',
    'Compute average salary per department with Collectors.averagingInt()',
    'Join all names into a comma-separated string with Collectors.joining()',
  ],
  'p-m4-l1': [
    'Create Optional.of(), Optional.ofNullable(), and Optional.empty()',
    'Use isPresent() and get() safely, then rewrite using ifPresent()',
    'Use orElse() and orElseGet() for defaults when empty',
    'Avoid NullPointerException by replacing null-return methods with Optional',
  ],
  'p-m4-l2': [
    'Chain map() on an Optional to transform its value',
    'Use flatMap() when the mapping function itself returns an Optional',
    'Use filter() to keep the value only if a condition holds',
    'Replace a deeply nested null-check chain with an Optional chain',
  ],
  'p-m4-l3': [
    'Use Predicate, Function, BiFunction, Consumer, and Supplier in one program',
    'Compose predicates with and(), or(), and negate()',
    'Compose functions with andThen() and compose() and explain the difference',
    'Use UnaryOperator and BinaryOperator as specialised Function types',
  ],
  'p-m4-l4': [
    'Convert a lambda to a static method reference (ClassName::method)',
    'Convert a lambda to an instance method reference on a specific object',
    'Convert a lambda to an instance method reference on an arbitrary instance (String::toUpperCase)',
    'Convert new ClassName() to a constructor reference (ClassName::new)',
  ],
  'p-m5-l1': [
    'Find a class in your code that has more than one responsibility',
    'Split it into focused classes, each with one reason to change',
    'Write an independent unit test for each focused class',
    'Verify the overall behaviour is unchanged after the refactor',
  ],
  'p-m5-l2': [
    'Identify a switch/if-else that grows whenever a new type is added',
    'Refactor it using an interface and polymorphism',
    'Add a new type without touching existing code',
    'Verify all existing tests still pass after the refactor',
  ],
  'p-m5-l3': [
    'Find an LSP violation (e.g., Square extends Rectangle breaking setWidth)',
    'Refactor using a shared interface instead of inheritance',
    'Write tests that pass for all subtypes interchangeably',
    'Explain in one sentence why the violation broke substitutability',
  ],
  'p-m5-l4': [
    'Split a fat interface into three smaller focused interfaces',
    'Implement only the relevant interfaces in each class',
    'Inject a dependency through the constructor instead of creating it inside',
    'Write a test that injects a mock implementation via the constructor',
  ],
  'p-m6-l1': [
    'Print JVM vendor, version, and OS info with System.getProperty()',
    'List all methods of String.class using reflection',
    'Load a class dynamically with Class.forName() and print its name',
    'Inspect the class-loader hierarchy starting from getClass().getClassLoader()',
  ],
  'p-m6-l2': [
    'Trigger a StackOverflowError with infinite recursion and catch it',
    'Measure heap usage with Runtime before and after allocating 10 MB of objects',
    'Use a WeakReference so the GC can reclaim the object when memory is tight',
    'Explain why local primitives live on the stack and objects live on the heap',
  ],
  'p-m6-l3': [
    'Allocate large objects in a loop and measure memory with Runtime',
    'Call System.gc() and compare memory before and after',
    'Use try-with-resources instead of finalize() for deterministic cleanup',
    'Explain why finalize() is deprecated and what replaces it',
  ],
  'p-m6-l4': [
    'Reproduce a visibility bug by reading a non-volatile flag from another thread',
    'Fix it by marking the flag volatile and confirming consistent behaviour',
    'Use AtomicInteger for a counter that requires both read and write atomicity',
    'Explain the happens-before guarantee that volatile provides',
  ],
  'p-m7-l1': [
    'Write one @Test method per public method in the class under test',
    'Use assertEquals to verify return values',
    'Use assertThrows to verify that the expected exception is thrown',
    'Run the tests from the IDE and confirm all pass',
  ],
  'p-m7-l2': [
    'Use assertEquals, assertNotEquals, assertTrue, and assertFalse',
    'Use assertNull and assertNotNull on Optional and nullable results',
    'Use assertArrayEquals to compare two int arrays',
    'Use assertAll() to group multiple assertions and see all failures at once',
  ],
  'p-m7-l3': [
    'Set up shared state in @BeforeEach and verify it is fresh each test',
    'Release resources in @AfterEach',
    'Open a shared resource once in @BeforeAll and close it in @AfterAll',
    'Add @DisplayName to each test for human-readable names in the report',
  ],
  'p-m7-l4': [
    'Create a mock with Mockito.mock() (or @Mock annotation)',
    'Stub a method with when(mock.method()).thenReturn(value)',
    'Verify the method was called with verify(mock).method()',
    'Use ArgumentCaptor to capture and assert the argument passed to the mock',
  ],
  'p-m8-l1': [
    'Map each CRUD operation to the correct HTTP method and status code',
    'Return 201 Created with a Location header for POST',
    'Return 404 Not Found when the resource does not exist',
    'Design a clean RESTful URL structure for a /products resource',
  ],
  'p-m8-l2': [
    'Create a new Spring Boot project with Spring Initializr',
    'Understand what @SpringBootApplication enables (scan, autoconfigure, config)',
    'Write a minimal endpoint that returns "Hello" as plain text',
    'Run the app and verify the endpoint works in a browser',
  ],
  'p-m8-l3': [
    'Create a @RestController with @GetMapping, @PostMapping, and @DeleteMapping',
    'Use @PathVariable to extract an id from the URL',
    'Use @RequestBody to deserialise a JSON request body to a Java record',
    'Add @Valid to @RequestBody and handle MethodArgumentNotValidException',
  ],
  'p-m8-l4': [
    'Return ResponseEntity.ok(body) for a successful GET',
    'Return ResponseEntity.created(uri).body(obj) for a successful POST',
    'Return ResponseEntity.notFound().build() for a missing resource',
    'Return ResponseEntity.badRequest().body(errorMessage) for validation failures',
  ],
};

/* ════════════════════════════════════════════════════════════
   LEVEL SYSTEM
══════════════════════════════════════════════════════════════ */
const LEVELS = [
  { level: 1,  min: 0,    max: 99,   title: 'Coffee Bean' },
  { level: 2,  min: 100,  max: 249,  title: 'Java Newbie' },
  { level: 3,  min: 250,  max: 499,  title: 'Code Brewer' },
  { level: 4,  min: 500,  max: 799,  title: 'Barista' },
  { level: 5,  min: 800,  max: 1199, title: 'Dev Roaster' },
  { level: 6,  min: 1200, max: 1699, title: 'Java Expert' },
  { level: 7,  min: 1700, max: 2299, title: 'Architect' },
  { level: 8,  min: 2300, max: 2999, title: 'JVM Sage' },
  { level: 9,  min: 3000, max: 3799, title: 'Java Master' },
  { level: 10, min: 3800, max: Infinity, title: 'Java Legend' },
];

function getLevelInfo(xp) {
  const lvl = LEVELS.find(l => xp >= l.min && xp <= l.max) || LEVELS[LEVELS.length - 1];
  const next = LEVELS.find(l => l.level === lvl.level + 1);
  const pct = next
    ? Math.round(((xp - lvl.min) / (next.min - lvl.min)) * 100)
    : 100;
  return { ...lvl, next, pct, xp };
}

/* ════════════════════════════════════════════════════════════
   PERSISTENCE (localStorage)
══════════════════════════════════════════════════════════════ */
const STORAGE_KEY = 'javasense_v1';

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch { return {}; }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getData() {
  const d = loadData();
  return {
    xp:             d.xp             ?? 0,
    completedLessons: d.completedLessons ?? [],
    passedQuizzes:       d.passedQuizzes       ?? [],
    passedModuleQuizzes: d.passedModuleQuizzes ?? [],
    completedTodos:      d.completedTodos      ?? {},
    streak:         d.streak         ?? 0,
    lastStudyDate:  d.lastStudyDate  ?? null,
    notes:          d.notes          ?? {},
    activityDates:  d.activityDates  ?? {},
    onboarded:      d.onboarded      ?? false,
    profile:        d.profile        ?? null,
  };
}

function mutateData(fn) {
  const d = getData();
  fn(d);
  saveData(d);
  return d;
}

/* ────────────────────────────────────────────────────────── */
/* Streak logic                                               */
/* ────────────────────────────────────────────────────────── */
function checkAndUpdateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  let changed = false;
  mutateData(d => {
    if (!d.lastStudyDate) {
      d.streak = 1; d.lastStudyDate = today; changed = true;
    } else if (d.lastStudyDate === today) {
      // already counted today
    } else {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (d.lastStudyDate === yesterday) {
        d.streak += 1;
      } else {
        d.streak = 1;
      }
      d.lastStudyDate = today;
      changed = true;
    }
  });
  return changed;
}

/* ════════════════════════════════════════════════════════════
   APP STATE
══════════════════════════════════════════════════════════════ */
const S = {
  view:        'home',   // 'home' | 'track' | 'lesson' | 'cheatsheet'
  trackId:     null,
  moduleIdx:   0,
  lessonIdx:   0,
  sidebarOpen: true,
  sidebarTab:  'modules', // 'modules' | 'cheatsheet'
  expandedMods: new Set(['b-m1', 'i-m1', 'p-m1']),
  searchQuery: '',
  searchOpen:  false,
  // onboarding
  obStep: 1,   // 1-4
  obData: { profession: null, experience: null, languages: [] },
};

/* ════════════════════════════════════════════════════════════
   TOAST SYSTEM
══════════════════════════════════════════════════════════════ */
function showToast(msg, type = 'info', duration = 3000) {
  const stack = document.getElementById('toastStack');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = msg;
  stack.appendChild(t);
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 350);
  }, duration);
}

/* ════════════════════════════════════════════════════════════
   RENDER: TOP BAR
══════════════════════════════════════════════════════════════ */
function renderTopBar() {
  const d = getData();
  const lvl = getLevelInfo(d.xp);
  const nextXp = lvl.next ? lvl.next.min : lvl.min;
  const curXp  = d.xp - lvl.min;
  const rangeXp = (lvl.next ? lvl.next.min : d.xp + 1) - lvl.min;

  return `
  <header class="topbar">
    <div class="brand" onclick="goHome()">
      ${javaLogo(26)}
      <span class="brand-name">JavaSense</span>
    </div>

    <button class="sidebar-toggle-btn" id="sidebarToggle"
            onclick="toggleSidebar()"
            title="Toggle sidebar"
            style="${S.view === 'home' ? 'visibility:hidden' : ''}">
      ☰
    </button>

    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input
        class="search-input"
        id="searchInput"
        type="text"
        placeholder="Search lessons, topics…"
        value="${escHtml(S.searchQuery)}"
        oninput="onSearch(this.value)"
        onfocus="openSearchDropdown()"
        onblur="closeSearchDropdown()"
        autocomplete="off"
      />
      <div class="search-results-dropdown" id="searchDropdown">
        ${renderSearchDropdown()}
      </div>
    </div>

    <div class="topbar-gap"></div>

    <div class="streak-tooltip-wrap">
      <div class="streak-badge">
        <span class="streak-flame">🔥</span>
        <span>${d.streak} day${d.streak !== 1 ? 's' : ''}</span>
      </div>
      <div class="streak-tooltip">
        <strong>${d.streak}-day streak!</strong><br>
        Keep studying daily to maintain it.
      </div>
    </div>

    <div class="xp-section">
      <div class="level-badge">
        <span>Lv</span>
        <span class="level-num">${lvl.level}</span>
      </div>
      <div class="xp-info">
        <div class="xp-label">${lvl.title} · ${d.xp} XP</div>
        <div class="xp-bar">
          <div class="xp-fill" style="width:${lvl.pct}%"></div>
        </div>
      </div>
    </div>
  </header>`;
}

/* ════════════════════════════════════════════════════════════
   RENDER: SEARCH DROPDOWN
══════════════════════════════════════════════════════════════ */
function renderSearchDropdown() {
  if (!S.searchQuery || S.searchQuery.length < 2) {
    return `<div class="search-empty">Type to search across all lessons…</div>`;
  }

  const q = S.searchQuery.toLowerCase();
  const results = [];

  Object.values(COURSES).forEach(course => {
    course.modules_data.forEach((mod, mi) => {
      mod.lessons.forEach((les, li) => {
        if (les.title.toLowerCase().includes(q)) {
          results.push({ course, mod, les, mi, li });
        }
      });
    });
  });

  if (!results.length) {
    return `<div class="search-empty">No lessons found for "<strong>${escHtml(S.searchQuery)}</strong>"</div>`;
  }

  return results.slice(0, 8).map(r => `
    <div class="search-result-row"
         onmousedown="navigateToLesson('${r.course.id}',${r.mi},${r.li})">
      <div class="srr-title">${highlight(r.les.title, S.searchQuery)}</div>
      <div class="srr-meta">${r.course.icon} ${r.course.name} · ${r.mod.title}</div>
    </div>`).join('');
}

function highlight(text, query) {
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return escHtml(text).replace(re, '<mark>$1</mark>');
}

/* ════════════════════════════════════════════════════════════
   RENDER: SIDEBAR
══════════════════════════════════════════════════════════════ */
function renderSidebar() {
  if (!S.trackId) return '';
  const course = COURSES[S.trackId];
  const d = getData();

  if (!S.sidebarOpen) {
    return `<aside class="sidebar hidden"></aside>`;
  }

  const modulesHTML = course.modules_data.map((mod, mi) => {
    const prevMod    = mi > 0 ? course.modules_data[mi-1] : null;
    // A module unlocks when the previous module's quiz is passed (or no previous module)
    const prevPassed = !prevMod || !prevMod.hasQuiz || d.passedModuleQuizzes.includes(prevMod.id)
                       || (prevMod.lessons||[]).every(l => d.completedLessons.includes(l.id)) && !MODULE_QUIZ_DATA[prevMod.id];
    const isLocked   = mod.locked && mi > 0 && !prevPassed;
    const modLessons = mod.lessons || [];
    const doneLessons = modLessons.filter(l => d.completedLessons.includes(l.id)).length;
    const total       = modLessons.length;
    const lessonsDone = total > 0 && doneLessons === total;
    const quizPassed  = d.passedModuleQuizzes.includes(mod.id);
    const isComplete  = lessonsDone && (!mod.hasQuiz || !MODULE_QUIZ_DATA[mod.id] || quizPassed);
    const isActive    = !isLocked && !isComplete && doneLessons > 0;
    const isExpanded  = S.expandedMods.has(mod.id);

    let dotClass = 'locked';
    if (isComplete)  dotClass = 'complete';
    else if (isActive || (mi === 0 && !isLocked)) dotClass = 'active';

    let titleClass = isLocked ? 'locked' : isComplete ? 'complete' : 'active';

    const pct = total > 0 ? Math.round((doneLessons / total) * 100) : 0;

    const lessonsHTML = mod.lessons.map((les, li) => {
      const isDone   = d.completedLessons.includes(les.id);
      const isCur    = S.view === 'lesson' && S.moduleIdx === mi && S.lessonIdx === li;
      const lesLocked = isLocked || (li > 0 && !d.completedLessons.includes(mod.lessons[li-1].id));
      let lesClass = 'les-item';
      if (lesLocked)  lesClass += ' locked';
      else if (isCur) lesClass += ' active';
      else if (isDone)lesClass += ' complete';

      let checkHTML = isDone
        ? `<div class="les-check done">✓</div>`
        : isCur
        ? `<div class="les-check cur"></div>`
        : `<div class="les-check"></div>`;

      return `
        <div class="${lesClass}"
             ${!lesLocked ? `onclick="navigateToLesson('${course.id}',${mi},${li})"` : ''}>
          ${checkHTML}
          <span>${les.title}</span>
        </div>`;
    }).join('');

    // Module quiz row (shown when all lessons done and this module has a quiz)
    let quizRowHTML = '';
    if (!isLocked && lessonsDone && MODULE_QUIZ_DATA[mod.id]) {
      if (quizPassed) {
        quizRowHTML = `
          <div class="les-item complete mq-row">
            <div class="les-check done">✓</div>
            <span>Module Quiz</span>
            <span style="margin-left:auto;font-size:10px;color:var(--green);font-weight:700">Passed</span>
          </div>`;
      } else {
        quizRowHTML = `
          <div class="les-item mq-row" style="cursor:pointer;border-color:var(--orange)"
               onclick="openModuleQuiz('${mod.id}')">
            <div class="les-check" style="border-color:var(--orange);color:var(--orange);font-size:13px">★</div>
            <span style="color:var(--orange);font-weight:700">Module Quiz</span>
            <span style="margin-left:auto;font-size:10px;color:var(--orange);font-weight:700">Take →</span>
          </div>`;
      }
    }

    return `
      <div class="mod-item">
        <div class="mod-header"
             onclick="${!isLocked ? `toggleMod('${mod.id}')` : ''}">
          <div class="mod-dot ${dotClass}"></div>
          <div class="mod-title ${titleClass}">${mod.title}</div>
          ${!isLocked && modLessons.length ? `<span class="mod-chevron${isExpanded ? ' open' : ''}">▶</span>` : ''}
          ${isLocked ? '<span style="font-size:11px;color:var(--text-4)">🔒</span>' : ''}
        </div>

        ${!isLocked && modLessons.length && isExpanded ? `
          <div class="mod-lessons open">
            ${total > 0 ? `
              <div class="mod-progress">
                <div class="mod-prog-bar">
                  <div class="mod-prog-fill" style="width:${pct}%"></div>
                </div>
                <div class="mod-prog-label">${doneLessons}/${total} lessons</div>
              </div>` : ''}
            ${lessonsHTML}
            ${quizRowHTML}
          </div>` : ''}
      </div>`;
  }).join('');

  return `
    <aside class="sidebar">
      <div class="sidebar-head">
        <div class="sidebar-track-label">${course.icon} ${course.name}</div>
        <button class="back-home-btn" onclick="goHome()">
          ← Back to Tracks
        </button>
      </div>

      <div class="sidebar-tabs">
        <div class="stab ${S.sidebarTab === 'modules' ? 'active' : ''}"
             onclick="setSidebarTab('modules')">Modules</div>
        <div class="stab ${S.sidebarTab === 'cheatsheet' ? 'active' : ''}"
             onclick="setSidebarTab('cheatsheet')">Cheat Sheet</div>
      </div>

      <div class="sidebar-body scroll-fade">
        ${S.sidebarTab === 'modules'
          ? modulesHTML
          : renderCheatsheetSidebar(course)}
      </div>
    </aside>`;
}

function renderCheatsheetSidebar(course) {
  return course.cheatsheet.map(item => `
    <div style="margin:6px 8px;border-radius:var(--radius);overflow:hidden;border:1px solid var(--border-2)">
      <div style="padding:5px 10px;background:var(--panel);font-size:10px;font-weight:700;color:var(--text-2);text-transform:uppercase;letter-spacing:.06em">${item.label}</div>
      <div style="padding:8px 10px;font-family:var(--font-mono);font-size:11px;color:var(--amber);background:var(--navy);white-space:pre">${escHtml(item.code)}</div>
    </div>`).join('');
}

/* ════════════════════════════════════════════════════════════
   RENDER: HOME SCREEN / DASHBOARD
══════════════════════════════════════════════════════════════ */

function renderActivityCalendar(activityDates) {
  const today = new Date();
  const WEEKS = 26; // ~6 months
  // Go back to Sunday of the week that was WEEKS ago
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - (WEEKS * 7 - 1));
  // Snap to Sunday
  startDate.setDate(startDate.getDate() - startDate.getDay());

  // Build week columns
  const weeks = [];
  let cur = new Date(startDate);
  while (cur <= today) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      if (cur <= today) {
        const key = cur.toISOString().slice(0, 10);
        const count = activityDates[key] || 0;
        const isToday = key === today.toISOString().slice(0, 10);
        week.push({ key, count, isToday, date: new Date(cur) });
      } else {
        week.push(null);
      }
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(week);
  }

  // Month labels
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let monthLabels = '';
  let lastMonth = -1;
  weeks.forEach(week => {
    const firstDay = week.find(d => d);
    if (firstDay) {
      const m = firstDay.date.getMonth();
      if (m !== lastMonth) { monthLabels += `<div class="cal-month-label">${monthNames[m]}</div>`; lastMonth = m; }
      else monthLabels += `<div class="cal-month-label"></div>`;
    }
  });

  const cellLevel = n => n === 0 ? '' : n === 1 ? 'cal-c1' : n <= 2 ? 'cal-c2' : n <= 3 ? 'cal-c3' : 'cal-c4';
  const weeksHTML = weeks.map(week => {
    const cells = week.map(day => {
      if (!day) return `<div class="cal-cell"></div>`;
      const lvl = cellLevel(day.count);
      const tip = day.count > 0 ? `${day.key}: ${day.count} lesson${day.count>1?'s':''}` : day.key;
      return `<div class="cal-cell ${lvl}${day.isToday ? ' today' : ''}" data-tip="${tip}"></div>`;
    }).join('');
    return `<div class="cal-week">${cells}</div>`;
  }).join('');

  const dayLabels = ['','Mon','','Wed','','Fri',''].map(l =>
    `<div class="cal-day-label">${l}</div>`).join('');

  return `
    <div class="cal-wrap">
      <div class="cal-months">${monthLabels}</div>
      <div class="cal-grid">
        <div class="cal-days-label">${dayLabels}</div>
        <div class="cal-weeks">${weeksHTML}</div>
      </div>
      <div class="cal-legend">
        <span>Less</span>
        <div class="cal-leg-cell" style="background:var(--border)"></div>
        <div class="cal-leg-cell cal-c1"></div>
        <div class="cal-leg-cell cal-c2"></div>
        <div class="cal-leg-cell cal-c3"></div>
        <div class="cal-leg-cell cal-c4"></div>
        <span>More</span>
      </div>
    </div>`;
}

function getNextLesson(d) {
  for (const course of Object.values(COURSES)) {
    for (const mod of course.modules_data) {
      for (const les of (mod.lessons || [])) {
        if (!d.completedLessons.includes(les.id)) {
          return { course, mod, les };
        }
      }
    }
  }
  return null;
}

function renderHome() {
  const d   = getData();
  const lvl = getLevelInfo(d.xp);
  const nextLvl = getLevelInfo(lvl.max + 1);
  const xpIntoLevel = d.xp - lvl.min;
  const xpNeeded    = lvl.max - lvl.min;
  const lvlPct      = Math.min(100, Math.round((xpIntoLevel / xpNeeded) * 100));

  const totalLessons = Object.values(COURSES).reduce((a, c) => a + c.modules_data.flatMap(m=>m.lessons).length, 0);
  const doneLessons  = d.completedLessons.length;
  const quizzesDone  = d.passedModuleQuizzes.length;
  const totalQuizzes = Object.keys(MODULE_QUIZ_DATA).length;

  // Todos stat
  const totalTodoItems = Object.values(LESSON_TODOS).reduce((a, arr) => a + arr.length, 0);
  const doneTodoItems  = Object.values(d.completedTodos).reduce((a, arr) => a + arr.length, 0);

  // Streak last-30 days
  const today = new Date();
  const streakDots = Array.from({length: 30}, (_, i) => {
    const d2 = new Date(today); d2.setDate(today.getDate() - (29 - i));
    const key = d2.toISOString().slice(0, 10);
    const active = !!(d.activityDates[key]);
    const isToday = key === today.toISOString().slice(0, 10);
    return `<div class="streak-pip${active?' active':''}${isToday?' today':''}"></div>`;
  }).join('');

  // Weekly goal (goal = 5 lessons/week)
  const WEEKLY_GOAL = 5;
  const weekStart = new Date(today); weekStart.setDate(today.getDate() - today.getDay());
  let weeklyDone = 0;
  for (let i = 0; i < 7; i++) {
    const d2 = new Date(weekStart); d2.setDate(weekStart.getDate() + i);
    const key = d2.toISOString().slice(0, 10);
    weeklyDone += (d.activityDates[key] || 0);
  }
  const weeklyPct = Math.min(100, Math.round((weeklyDone / WEEKLY_GOAL) * 100));
  const weekDayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const goalDots = weekDayNames.map((name, i) => {
    const d2 = new Date(weekStart); d2.setDate(weekStart.getDate() + i);
    const key = d2.toISOString().slice(0, 10);
    const active = !!(d.activityDates[key]);
    return `<div class="goal-dot${active?' done':''}" title="${name}">${active?'✓':name[0]}</div>`;
  }).join('');

  // Next lesson recommendation
  const next = getNextLesson(d);
  const nextHTML = next ? `
    <div class="dash-panel">
      <div class="dash-panel-hdr"><h3>▶ Continue Learning</h3><span class="time-badge">⏱ ~15 min</span></div>
      <div class="next-card" onclick="navigateToLesson('${next.course.id}',${next.course.modules_data.indexOf(next.mod)},${(next.mod.lessons||[]).indexOf(next.les)})">
        <div class="next-icon">${next.course.icon}</div>
        <div class="next-info">
          <div class="next-label">${next.course.name} › ${next.mod.title}</div>
          <div class="next-title">${next.les.title}</div>
          <div class="next-meta">+${next.les.xp} XP on completion</div>
        </div>
        <div class="next-arrow">→</div>
      </div>
    </div>` : `
    <div class="dash-panel">
      <div class="dash-panel-hdr"><h3>🏆 All Done!</h3></div>
      <div style="padding:20px 18px;text-align:center;color:var(--text-2);font-size:13px">
        You have completed every lesson. Incredible! 🎉
      </div>
    </div>`;

  // Track progress
  const trackProgressHTML = Object.values(COURSES).map(c => {
    const all  = c.modules_data.flatMap(m => m.lessons);
    const done = all.filter(l => d.completedLessons.includes(l.id)).length;
    const pct  = all.length > 0 ? Math.round((done / all.length) * 100) : 0;
    const fillColors = {beginner:'linear-gradient(90deg,#22c55e,#4ade80)', intermediate:'linear-gradient(90deg,#60a5fa,#a78bfa)', professional:'linear-gradient(90deg,var(--orange),var(--amber))'};
    const pctColors  = {beginner:'var(--green)', intermediate:'var(--blue)', professional:'var(--orange)'};
    return `
      <div class="track-prog-item" onclick="selectTrack('${c.id}')">
        <div class="track-prog-emoji">${c.icon}</div>
        <div class="track-prog-detail">
          <div class="track-prog-name">${c.name}</div>
          <div class="track-prog-bar2"><div class="track-prog-fill2" style="width:${pct}%;background:${fillColors[c.id]||'var(--orange)'}"></div></div>
          <div class="track-prog-nums">${done} / ${all.length} lessons · ${c.modules} modules</div>
        </div>
        <div class="track-prog-pct2" style="color:${pctColors[c.id]||'var(--orange)'}">${pct}%</div>
      </div>`;
  }).join('');

  // Achievements
  const ACHIEVEMENTS = [
    { id:'first',  icon:'🌱', name:'First Step',   cond: doneLessons >= 1 },
    { id:'five',   icon:'🔥', name:'On Fire',      cond: doneLessons >= 5 },
    { id:'ten',    icon:'⭐', name:'Star Pupil',   cond: doneLessons >= 10 },
    { id:'twenty', icon:'🚀', name:'Rocketing',    cond: doneLessons >= 20 },
    { id:'fifty',  icon:'💎', name:'Diamond',      cond: doneLessons >= 50 },
    { id:'all',    icon:'🏆', name:'Completionist',cond: doneLessons >= totalLessons },
    { id:'streak3',icon:'📅', name:'3-Day Streak', cond: d.streak >= 3 },
    { id:'streak7',icon:'🗓', name:'Week Warrior', cond: d.streak >= 7 },
    { id:'quiz1',  icon:'📝', name:'Quiz Taker',   cond: quizzesDone >= 1 },
    { id:'quiz3',  icon:'🎯', name:'Quiz Pro',     cond: quizzesDone >= 3 },
    { id:'xp500',  icon:'⚡', name:'500 XP Club',  cond: d.xp >= 500 },
    { id:'xp1k',   icon:'💥', name:'1K XP',        cond: d.xp >= 1000 },
    { id:'todo10', icon:'✅', name:'Todo Master',  cond: doneTodoItems >= 10 },
    { id:'level5', icon:'👑', name:'Level 5+',     cond: lvl.level >= 5 },
    { id:'intermed',icon:'🎓',name:'Intermediate', cond: Object.values(COURSES).find(c=>c.id==='intermediate')?.modules_data.flatMap(m=>m.lessons).every(l=>d.completedLessons.includes(l.id)) },
    { id:'pro',    icon:'🦾', name:'Professional', cond: Object.values(COURSES).find(c=>c.id==='professional')?.modules_data.flatMap(m=>m.lessons).every(l=>d.completedLessons.includes(l.id)) },
  ];
  const achHTML = ACHIEVEMENTS.map(a => `
    <div class="ach-badge ${a.cond ? 'earned' : 'locked'}" title="${a.name}${a.cond ? ' (Earned!)' : ' (Locked)'}">
      <div class="ach-badge-icon">${a.icon}</div>
      <div class="ach-badge-name">${a.name}</div>
    </div>`).join('');

  // Recent completed lessons (last 8, pull from completedLessons in reverse)
  const recentIds = [...d.completedLessons].reverse().slice(0, 8);
  const recentHTML = recentIds.length === 0
    ? `<div style="padding:16px 18px;font-size:13px;color:var(--text-3)">No lessons completed yet. Start your first lesson!</div>`
    : recentIds.map(id => {
        let lesTitle = id, trackName = '', xpAmt = 0;
        for (const c of Object.values(COURSES)) {
          for (const mod of c.modules_data) {
            const found = (mod.lessons||[]).find(l => l.id === id);
            if (found) { lesTitle = found.title; trackName = c.name; xpAmt = found.xp; break; }
          }
          if (trackName) break;
        }
        return `
          <div class="activity-item">
            <div class="act-dot orange"></div>
            <div class="act-info">
              <div class="act-title">${lesTitle}</div>
              <div class="act-sub">${trackName}</div>
            </div>
            <div class="act-xp">+${xpAmt} XP</div>
          </div>`;
      }).join('');

  // Active days this month
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  let activeDaysMonth = 0;
  for (let i = 0; i <= today.getDate(); i++) {
    const d2 = new Date(monthStart); d2.setDate(i + 1);
    if (d.activityDates[d2.toISOString().slice(0, 10)]) activeDaysMonth++;
  }

  // Total activity days ever
  const totalActiveDays = Object.keys(d.activityDates).filter(k => d.activityDates[k] > 0).length;

  // Estimated hours remaining
  const remainingLessons = totalLessons - doneLessons;
  const estHoursLeft = Math.round(remainingLessons * 0.25);

  return `
    <div class="content" style="overflow-y:auto">
    <div class="dash">

      <!-- Hero bar -->
      <div class="dash-hero">
        <div class="dash-hero-avatar">${lvl.level}</div>
        <div class="dash-hero-info">
          <h2>${javaLogo(22)} JavaSense Dashboard</h2>
          <p>Level ${lvl.level} · ${lvl.title} &nbsp;·&nbsp; ${d.xp - lvl.min} / ${xpNeeded} XP to Level ${lvl.level + 1}</p>
          <div class="dash-hero-lvl-bar" style="margin-top:8px">
            <div class="dash-hero-lvl-fill" style="width:${lvlPct}%"></div>
          </div>
        </div>
        <div class="dash-hero-xp">
          <div class="xp-val">⚡${d.xp}</div>
          <div class="xp-label">Total XP</div>
          <div style="font-size:11px;color:var(--text-3);margin-top:4px">${lvlPct}% to next level</div>
        </div>
      </div>

      <!-- Stat cards -->
      <div class="dash-stats">
        <div class="stat-card orange">
          <div class="stat-card-icon">📚</div>
          <div class="stat-card-val">${doneLessons}</div>
          <div class="stat-card-label">Lessons Done</div>
          <div class="stat-card-sub">${totalLessons - doneLessons} remaining</div>
        </div>
        <div class="stat-card amber">
          <div class="stat-card-icon">🔥</div>
          <div class="stat-card-val">${d.streak}</div>
          <div class="stat-card-label">Day Streak</div>
          <div class="stat-card-sub">${totalActiveDays} active days total</div>
        </div>
        <div class="stat-card blue">
          <div class="stat-card-icon">📝</div>
          <div class="stat-card-val">${quizzesDone}</div>
          <div class="stat-card-label">Quizzes Passed</div>
          <div class="stat-card-sub">${totalQuizzes - quizzesDone} remaining</div>
        </div>
        <div class="stat-card green">
          <div class="stat-card-icon">✅</div>
          <div class="stat-card-val">${doneTodoItems}</div>
          <div class="stat-card-label">Todos Done</div>
          <div class="stat-card-sub">of ${totalTodoItems} total tasks</div>
        </div>
        <div class="stat-card purple">
          <div class="stat-card-icon">⏳</div>
          <div class="stat-card-val">${estHoursLeft}h</div>
          <div class="stat-card-label">Est. Remaining</div>
          <div class="stat-card-sub">${activeDaysMonth} active days this month</div>
        </div>
      </div>

      <!-- Two-column grid -->
      <div class="dash-grid">
        <!-- Left column -->
        <div class="dash-col">

          <!-- Activity calendar -->
          <div class="dash-panel">
            <div class="dash-panel-hdr">
              <h3>📅 Activity Calendar</h3>
              <span>${totalActiveDays} active day${totalActiveDays!==1?'s':''}</span>
            </div>
            ${renderActivityCalendar(d.activityDates)}
          </div>

          <!-- Track progress -->
          <div class="dash-panel">
            <div class="dash-panel-hdr"><h3>📊 Track Progress</h3><span>Click to open</span></div>
            ${trackProgressHTML}
          </div>

          <!-- Achievements -->
          <div class="dash-panel">
            <div class="dash-panel-hdr">
              <h3>🏅 Achievements</h3>
              <span>${ACHIEVEMENTS.filter(a=>a.cond).length} / ${ACHIEVEMENTS.length} earned</span>
            </div>
            <div class="ach-grid">${achHTML}</div>
          </div>

        </div>

        <!-- Right column -->
        <div class="dash-col">

          <!-- Next lesson -->
          ${nextHTML}

          <!-- Weekly goal -->
          <div class="dash-panel">
            <div class="dash-panel-hdr"><h3>🎯 Weekly Goal</h3><span>${weeklyDone} / ${WEEKLY_GOAL} lessons</span></div>
            <div class="goal-wrap">
              <div class="goal-row">
                <div class="goal-label">This week</div>
                <div class="goal-count">${weeklyDone}<span style="font-size:13px;color:var(--text-3);font-weight:600"> / ${WEEKLY_GOAL}</span></div>
              </div>
              <div class="goal-dots">${goalDots}</div>
              <div class="goal-bar"><div class="goal-fill" style="width:${weeklyPct}%"></div></div>
              <div class="goal-tip">${weeklyPct >= 100 ? '🎉 Goal complete! Great work this week.' : `${WEEKLY_GOAL - weeklyDone} more lesson${WEEKLY_GOAL-weeklyDone!==1?'s':''} to hit your weekly goal.`}</div>
            </div>
          </div>

          <!-- 30-day streak heatmap -->
          <div class="dash-panel">
            <div class="dash-panel-hdr"><h3>🔥 Last 30 Days</h3><span>${d.streak}-day streak</span></div>
            <div class="streak-heatrow">${streakDots}</div>
          </div>

          <!-- Recent activity -->
          <div class="dash-panel">
            <div class="dash-panel-hdr"><h3>🕐 Recent Lessons</h3><span>Last ${Math.min(8,recentIds.length)}</span></div>
            <div class="activity-list">${recentHTML}</div>
          </div>

        </div>
      </div>

      <!-- Track cards (original) -->
      <div style="margin-bottom:8px;font-size:13px;font-weight:700;color:var(--text-2);text-transform:uppercase;letter-spacing:.07em">All Tracks</div>
      <div class="tracks-grid">${Object.values(COURSES).map(c => {
        const all  = c.modules_data.flatMap(m => m.lessons);
        const done = all.filter(l => d.completedLessons.includes(l.id)).length;
        const pct  = all.length > 0 ? Math.round((done / all.length) * 100) : 0;
        const started = done > 0;
        return `
          <div class="track-card" onclick="selectTrack('${c.id}')">
            <div class="track-top-bar ${c.tagBar}"></div>
            <div class="track-icon">${c.icon}</div>
            <div class="track-name">${c.name}</div>
            <div class="track-tag ${c.tagClass}">${c.tag}</div>
            <div class="track-desc">${c.desc}</div>
            <div class="track-meta">
              <span class="track-meta-item"><i>📦</i> ${c.modules} modules</span>
              <span class="track-meta-item"><i>📖</i> ${c.lessons} lessons</span>
              <span class="track-meta-item"><i>⏱</i> ~${c.hours}h</span>
            </div>
            <div class="track-progress-wrap">
              <div class="track-prog-row">
                <span style="font-size:11px;color:var(--text-3)">${started ? `${done}/${all.length} lessons` : 'Not started'}</span>
                <span class="track-prog-pct ${c.fillClass}">${pct}%</span>
              </div>
              <div class="track-prog-bar">
                <div class="track-prog-fill ${c.fillClass}" style="width:${pct}%"></div>
              </div>
            </div>
            <button class="track-cta">${started ? '▶  Continue Learning' : '🚀  Start Track'}</button>
          </div>`;
      }).join('')}</div>

    </div>
    </div>`;
}

/* ════════════════════════════════════════════════════════════
   RENDER: TRACK / MODULE OVERVIEW
══════════════════════════════════════════════════════════════ */
function renderTrackOverview() {
  const course = COURSES[S.trackId];
  const mod    = course.modules_data[S.moduleIdx];
  const d      = getData();

  const prevMod2   = S.moduleIdx > 0 ? course.modules_data[S.moduleIdx - 1] : null;
  const prevPassed2 = !prevMod2 || !prevMod2.hasQuiz || d.passedModuleQuizzes.includes(prevMod2.id)
                      || (prevMod2.lessons||[]).every(l => d.completedLessons.includes(l.id)) && !MODULE_QUIZ_DATA[prevMod2.id];
  const isLocked   = mod.locked && S.moduleIdx > 0 && !prevPassed2;

  if (isLocked) {
    const needsQuiz = prevMod2 && MODULE_QUIZ_DATA[prevMod2.id] && !d.passedModuleQuizzes.includes(prevMod2.id);
    return `
      <div class="empty-state" style="height:100%">
        <div class="icon">🔒</div>
        <h3>Module Locked</h3>
        <p>${needsQuiz
          ? `Complete all lessons in <strong>${prevMod2.title}</strong> and pass the Module Quiz to unlock this module.`
          : `Complete all lessons in <strong>${prevMod2.title}</strong> to unlock this module.`
        }</p>
        ${needsQuiz && (prevMod2.lessons||[]).every(l => d.completedLessons.includes(l.id))
          ? `<button onclick="openModuleQuiz('${prevMod2.id}')" style="margin-top:18px;padding:10px 24px;background:linear-gradient(135deg,var(--orange),var(--orange-2));color:#fff;font-weight:800;border:none;border-radius:var(--radius);cursor:pointer;font-size:14px">
               📝 Take ${prevMod2.title} Quiz →
             </button>`
          : ''}
      </div>`;
  }

  const totalLessons  = (mod.lessons || []).length;
  const doneLessons   = (mod.lessons || []).filter(l => d.completedLessons.includes(l.id)).length;
  const allLessonsDone = totalLessons > 0 && doneLessons === totalLessons;
  const quizData      = MODULE_QUIZ_DATA[mod.id];
  const quizPassed    = d.passedModuleQuizzes.includes(mod.id);

  const lessonsHTML = (mod.lessons || []).map((les, li) => {
    const isDone    = d.completedLessons.includes(les.id);
    const prevDone  = li === 0 || d.completedLessons.includes(mod.lessons[li-1].id);
    const lesLocked = !prevDone && !isDone;

    return `
      <div class="mo-lesson-card${lesLocked ? ' locked' : ''}"
           ${!lesLocked ? `onclick="navigateToLesson('${course.id}',${S.moduleIdx},${li})"` : ''}>
        <div class="mo-les-num ${isDone ? 'done' : (!lesLocked ? 'cur' : '')}">
          ${isDone ? '✓' : li + 1}
        </div>
        <div class="mo-les-info">
          <div class="mo-les-title">${les.title}</div>
          <div class="mo-les-xp">+${les.xp} XP</div>
        </div>
        <div class="mo-les-status">
          ${isDone    ? `<span class="status-done">✓ Done</span>`
          : !lesLocked ? `<span class="status-cur">→ Start</span>`
          : `<span class="status-locked">🔒 Locked</span>`}
        </div>
      </div>`;
  }).join('');

  // Module quiz card (shown below lessons when all done)
  let quizCardHTML = '';
  if (quizData && allLessonsDone) {
    if (quizPassed) {
      quizCardHTML = `
        <div class="mo-quiz-done" style="margin-top:20px">
          <div class="mo-quiz-done-icon">✓</div>
          <div>
            <div class="mo-quiz-done-text">Module Quiz Passed!</div>
            <div style="font-size:12px;color:var(--text-3);margin-top:3px">${quizData.title} · +${quizData.xpReward} XP earned</div>
          </div>
        </div>`;
    } else {
      quizCardHTML = `
        <div class="mo-quiz-card" style="margin-top:20px" onclick="openModuleQuiz('${mod.id}')">
          <div class="mo-quiz-icon">📝</div>
          <div class="mo-quiz-info">
            <div class="mo-quiz-title">Module Quiz</div>
            <div class="mo-quiz-sub">5 questions · +${quizData.xpReward} XP · Required to unlock next module</div>
          </div>
          <div class="mo-quiz-arrow">→</div>
        </div>`;
    }
  }

  return `
    <div class="module-overview">
      <div class="mo-breadcrumb">
        <a onclick="goHome()">Home</a> <span>›</span>
        <a onclick="selectTrack('${course.id}')">${course.name}</a> <span>›</span>
        <span style="color:var(--text-2)">${mod.title}</span>
      </div>
      <h2 class="mo-title">${mod.title}</h2>
      <p class="mo-subtitle">${totalLessons} lessons · Module ${S.moduleIdx + 1} of ${course.modules_data.length}</p>
      <div class="mo-lessons-list">
        ${lessonsHTML || `<div class="empty-state"><div class="icon">🚧</div><h3>Coming Soon</h3><p>Lesson content is being prepared.</p></div>`}
        ${quizCardHTML}
      </div>
    </div>`;
}

/* ════════════════════════════════════════════════════════════
   SYNTAX HIGHLIGHTER  (simple Java coloriser)
══════════════════════════════════════════════════════════════ */
function syntaxHighlight(raw) {
  // 1. HTML-escape the raw code first
  let s = raw
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;');

  // 2. Protect string literals and comments before keyword pass
  const SLOTS = [];
  function protect(match, cls) {
    const idx = SLOTS.length;
    SLOTS.push(`<span class="${cls}">${match}</span>`);
    return `\x00${idx}\x00`;
  }

  // Block comments
  s = s.replace(/\/\*[\s\S]*?\*\//g, m => protect(m,'syn-cm'));
  // Line comments
  s = s.replace(/\/\/[^\n]*/g, m => protect(m,'syn-cm'));
  // String literals
  s = s.replace(/"(?:[^"\\]|\\.)*"/g, m => protect(m,'syn-str'));
  // Char literals
  s = s.replace(/'(?:[^'\\]|\\.)*'/g, m => protect(m,'syn-str'));

  // 3. Keywords
  const KW = ['abstract','assert','boolean','break','byte','case','catch','char',
    'class','const','continue','default','do','double','else','enum','extends',
    'final','finally','float','for','if','implements','import','instanceof',
    'int','interface','long','native','new','package','private','protected',
    'public','return','short','static','strictfp','super','switch','synchronized',
    'this','throw','throws','transient','try','void','volatile','while',
    'true','false','null','var','record','sealed','permits'];
  const kwRe = new RegExp(`\\b(${KW.join('|')})\\b`,'g');
  s = s.replace(kwRe, '<span class="syn-kw">$1</span>');

  // 4. Common Java types
  const TYPES = ['String','Integer','Double','Float','Long','Boolean','Object',
    'ArrayList','HashMap','HashSet','List','Map','Set','Scanner','Math',
    'System','Arrays','Collections','Optional','Thread','Runnable'];
  const tyRe = new RegExp(`\\b(${TYPES.join('|')})\\b`,'g');
  s = s.replace(tyRe, '<span class="syn-ty">$1</span>');

  // 5. Numbers
  s = s.replace(/\b(\d+\.?\d*[LlFfDd]?)\b/g,'<span class="syn-num">$1</span>');

  // 6. Method calls  foo(
  s = s.replace(/\b([a-zA-Z_]\w*)(?=\s*\()/g,'<span class="syn-fn">$1</span>');

  // 7. Restore protected slots
  s = s.replace(/\x00(\d+)\x00/g, (_,i) => SLOTS[+i]);

  return s;
}

/* ════════════════════════════════════════════════════════════
   RENDER: LESSON CONTENT
══════════════════════════════════════════════════════════════ */
function renderLessonContent(lesId) {
  const sections = LESSON_CONTENT[lesId];
  if (!sections) {
    return `<div class="placeholder-content">
      <div class="placeholder-icon">🚧</div>
      <div class="placeholder-label">Content coming soon</div>
      <div class="placeholder-sub">This lesson is being prepared.</div>
    </div>`;
  }

  return `<div class="lesson-content">${sections.map(sec => {
    switch (sec.t) {
      case 'text':
        return `<div class="lc-text">${sec.html}</div>`;
      case 'h':
        return `<div class="lc-section-title">${sec.text}</div>`;
      case 'code':
        return `<div class="lc-code-block">
          <div class="lc-code-header">
            <span class="lc-code-lang">${sec.lang || 'Java'}</span>
            <span class="lc-code-desc">${escHtml(sec.label || '')}</span>
          </div>
          <pre class="lc-code-pre">${syntaxHighlight(sec.code)}</pre>
        </div>`;
      case 'tip':
        return `<div class="lc-callout lc-callout-tip">
          <span class="lc-callout-icon">💡</span>
          <div class="lc-callout-body">${sec.html}</div>
        </div>`;
      case 'key':
        return `<div class="lc-callout lc-callout-key">
          <span class="lc-callout-icon">🔑</span>
          <div class="lc-callout-body">${sec.html}</div>
        </div>`;
      case 'warn':
        return `<div class="lc-callout lc-callout-warn">
          <span class="lc-callout-icon">⚠️</span>
          <div class="lc-callout-body">${sec.html}</div>
        </div>`;
      default:
        return '';
    }
  }).join('')}</div>`;
}

/* ════════════════════════════════════════════════════════════
   RENDER: LESSON (placeholder shell)
══════════════════════════════════════════════════════════════ */
function renderLessonShell() {
  const course = COURSES[S.trackId];
  const mod    = course.modules_data[S.moduleIdx];
  const les    = (mod.lessons || [])[S.lessonIdx];
  const d      = getData();

  if (!les) return renderTrackOverview();

  const isDone  = d.completedLessons.includes(les.id);
  const isFirst = S.moduleIdx === 0 && S.lessonIdx === 0;
  const allLessons = course.modules_data.flatMap(m => m.lessons);
  const curIdx  = allLessons.findIndex(l => l.id === les.id);
  const hasPrev = curIdx > 0;
  const hasNext = curIdx < allLessons.length - 1;

  return `
    <div class="lesson-shell">
      <div class="lesson-topbar">
        <div class="les-breadcrumb">
          <a onclick="goHome()" style="cursor:pointer;color:var(--text-3)">Home</a>
          <span class="sep">›</span>
          <a onclick="selectTrack('${course.id}')" style="cursor:pointer;color:var(--text-3)">${course.name}</a>
          <span class="sep">›</span>
          <span style="color:var(--text-2)">${mod.title}</span>
        </div>
        <div class="les-title-row">
          <h1 class="les-title">${les.title}</h1>
          <div class="les-xp-pill">⚡ +${les.xp} XP</div>
        </div>
      </div>

      <div class="lesson-body">
        ${renderLessonContent(les.id)}
        ${renderJavaEditor(les.id)}
        ${renderTodoList(les.id)}
        ${isDone ? `<div style="margin-top:16px;padding:12px 16px;background:var(--green-dim);border:1px solid var(--green);border-radius:var(--radius);color:var(--green);font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px;max-width:740px">✅ Lesson completed — great work!</div>` : ''}
      </div>

      <div class="lesson-footer">
        <button class="btn btn-ghost"
                ${!hasPrev ? 'disabled' : ''}
                onclick="${hasPrev ? `prevLesson()` : ''}">
          ← Previous
        </button>

        <div class="les-nav-info">
          Lesson ${S.lessonIdx + 1} of ${mod.lessons.length} in this module
        </div>

        ${isDone
          ? `<button class="btn btn-secondary" onclick="${hasNext ? 'nextLesson()' : `selectTrack('${course.id}')`}">
               ${hasNext ? 'Next →' : 'Finish Module'}
             </button>`
          : `<button class="btn btn-primary" onclick="completeLesson('${les.id}',${les.xp})">
               Mark Complete ✓
             </button>`
        }
      </div>
    </div>`;
}

/* ════════════════════════════════════════════════════════════
   ONBOARDING WIZARD
══════════════════════════════════════════════════════════════ */
const OB_PROFESSIONS = [
  { id:'cs-student',    icon:'🎓', name:'CS / IT Student',        sub:'Studying computer science or a related degree' },
  { id:'other-student', icon:'📚', name:'Other Student',           sub:'Studying a non-tech field, exploring Java' },
  { id:'developer',     icon:'💻', name:'Software Developer',      sub:'Working professionally with other languages' },
  { id:'data',          icon:'📊', name:'Data Scientist / Analyst',sub:'Working with data, stats, or ML' },
  { id:'devops',        icon:'⚙️', name:'DevOps / SysAdmin',       sub:'Infrastructure, automation, scripting' },
  { id:'designer',      icon:'🎨', name:'Designer / Frontend',     sub:'Web / UX / UI, want to learn backend' },
  { id:'manager',       icon:'📋', name:'Manager / Business',      sub:'Non-technical, understanding tech concepts' },
  { id:'other',         icon:'✨', name:'Other / Just Curious',    sub:'Exploring Java out of personal interest' },
];

const OB_EXPERIENCE = [
  { id:'none',       icon:'🌱', name:'No experience',       sub:'I have never written code before' },
  { id:'beginner',   icon:'🐣', name:'Some basics',         sub:'Done a tutorial or two, written small scripts' },
  { id:'moderate',   icon:'🔧', name:'Comfortable coder',   sub:'Built real projects in at least one language' },
  { id:'experienced',icon:'🚀', name:'Experienced dev',     sub:'I write code professionally every day' },
];

const OB_LANGUAGES = [
  { id:'python',     icon:'🐍', name:'Python' },
  { id:'javascript', icon:'🟨', name:'JavaScript / TS' },
  { id:'csharp',     icon:'💜', name:'C#' },
  { id:'cpp',        icon:'⚡', name:'C / C++' },
  { id:'kotlin',     icon:'🟣', name:'Kotlin' },
  { id:'swift',      icon:'🍊', name:'Swift' },
  { id:'ruby',       icon:'💎', name:'Ruby' },
  { id:'go',         icon:'🔵', name:'Go' },
  { id:'php',        icon:'🐘', name:'PHP' },
  { id:'rust',       icon:'🦀', name:'Rust' },
  { id:'scala',      icon:'♻️', name:'Scala' },
  { id:'other-lang', icon:'🌐', name:'Other' },
];

function obRecommend() {
  const { profession, experience, languages } = S.obData;
  const hasOOP   = languages.some(l => ['csharp','kotlin','swift','scala','cpp'].includes(l));
  const hasDynamic = languages.some(l => ['python','javascript','ruby','php'].includes(l));
  const isExp    = experience === 'experienced';
  const isMod    = experience === 'moderate';
  const isBeg    = experience === 'beginner' || experience === 'none';

  // Professional: experienced dev with OOP lang or Kotlin/Scala (close to Java)
  if (isExp && (hasOOP || languages.includes('kotlin') || languages.includes('scala'))) {
    return { track:'professional', reason:'You already know OOP and professional coding patterns. The Professional track jumps straight to design patterns, concurrency, JVM internals, and Spring Boot — no time wasted on basics.' };
  }
  // Intermediate: experienced with dynamic langs, or moderate with any lang
  if (isExp && hasDynamic) {
    return { track:'intermediate', reason:'You know how to code, but Java\'s strict typing, interfaces, and inheritance patterns will be new. The Intermediate track covers these without boring you with syntax basics.' };
  }
  if (isMod && (hasOOP || hasDynamic)) {
    return { track:'intermediate', reason:'You have real project experience. The Intermediate track will move fast through OOP concepts and get you into generics, collections, and exception handling quickly.' };
  }
  if (profession === 'developer' && !isBeg) {
    return { track:'intermediate', reason:'As a developer you already think in code. Skip the "what is a variable" basics and start with Java\'s class system, interfaces, and collections.' };
  }
  // Beginner for everyone else
  return { track:'beginner', reason:'The Beginner track builds a rock-solid foundation — syntax, types, OOP, and essential tools — before moving you to advanced topics. You\'ll be writing real Java within the first hour.' };
}

function obTrackInfo(trackId) {
  const c = COURSES[trackId];
  return {
    icon: c.icon, name: c.name, desc: c.desc,
    modules: c.modules, lessons: c.lessons, hours: c.hours,
  };
}

function renderOnboarding() {
  const TOTAL_STEPS = 4;
  const step = S.obStep;
  const pct  = Math.round((step / TOTAL_STEPS) * 100);
  const { profession, experience, languages } = S.obData;

  let stepLabel = '';
  let title = '';
  let subtitle = '';
  let bodyHTML = '';
  let backDisabled = step === 1;
  let nextDisabled = false;
  let nextLabel = step === TOTAL_STEPS ? 'Start Learning →' : 'Continue →';

  /* ── STEP 1: Profession ── */
  if (step === 1) {
    stepLabel = 'Step 1 of 4 · About You';
    title = 'What best describes you?';
    subtitle = 'We\'ll use this to personalise your learning path and recommendation.';
    nextDisabled = !profession;
    bodyHTML = `<div class="ob-options cols2">${OB_PROFESSIONS.map(p => `
      <div class="ob-opt${profession===p.id?' selected':''}" onclick="obSelect('profession','${p.id}')">
        <div class="ob-opt-icon">${p.icon}</div>
        <div class="ob-opt-info">
          <div class="ob-opt-name">${p.name}</div>
          <div class="ob-opt-sub">${p.sub}</div>
        </div>
        <div class="ob-opt-check">${profession===p.id?'✓':''}</div>
      </div>`).join('')}</div>`;
  }

  /* ── STEP 2: Experience ── */
  else if (step === 2) {
    stepLabel = 'Step 2 of 4 · Experience';
    title = 'How much programming experience do you have?';
    subtitle = 'Be honest — we use this to skip content you already know and focus on what matters.';
    nextDisabled = !experience;
    bodyHTML = `<div class="ob-options">${OB_EXPERIENCE.map(e => `
      <div class="ob-opt${experience===e.id?' selected':''}" onclick="obSelect('experience','${e.id}')">
        <div class="ob-opt-icon">${e.icon}</div>
        <div class="ob-opt-info">
          <div class="ob-opt-name">${e.name}</div>
          <div class="ob-opt-sub">${e.sub}</div>
        </div>
        <div class="ob-opt-check">${experience===e.id?'✓':''}</div>
      </div>`).join('')}</div>`;
  }

  /* ── STEP 3: Languages ── */
  else if (step === 3) {
    stepLabel = 'Step 3 of 4 · Languages';
    const isNone = experience === 'none';
    title = isNone ? 'Any language exposure?' : 'Which languages do you already know?';
    subtitle = isNone
      ? 'Even partial exposure counts. Select any you\'ve seen before, or skip this step.'
      : 'Select all that apply. This helps us draw comparisons to Java from what you already know.';
    bodyHTML = `
      <div class="ob-chips">${OB_LANGUAGES.map(l => `
        <div class="ob-chip${languages.includes(l.id)?' selected':''}" onclick="obToggleLang('${l.id}')">
          <span>${l.icon}</span><span>${l.name}</span>
        </div>`).join('')}
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--text-3)">
        ${languages.length === 0 ? '💡 Select none if this is your first language — that\'s completely fine!' : `${languages.length} language${languages.length>1?'s':''} selected`}
      </div>`;
  }

  /* ── STEP 4: Recommendation ── */
  else if (step === 4) {
    stepLabel = 'Step 4 of 4 · Your Plan';
    title = 'Here\'s your personalised recommendation';
    subtitle = 'Based on your profile, we\'ve picked the best starting track. You can always switch.';

    const rec = obRecommend();
    const recInfo = obTrackInfo(rec.track);
    const others  = Object.keys(COURSES).filter(id => id !== rec.track);

    const profLabel = OB_PROFESSIONS.find(p => p.id === profession)?.name || '';
    const expLabel  = OB_EXPERIENCE.find(e => e.id === experience)?.name || '';
    const langLabels= languages.map(l => OB_LANGUAGES.find(x=>x.id===l)?.name).filter(Boolean);

    const profileTags = [profLabel, expLabel, ...langLabels].filter(Boolean).map(t =>
      `<span class="ob-profile-tag">${t}</span>`).join('');

    bodyHTML = `
      <div style="font-size:12px;color:var(--text-3);margin-bottom:10px">Your profile:</div>
      <div class="ob-profile-strip" style="margin-bottom:16px">${profileTags || '<span class="ob-profile-tag">General learner</span>'}</div>

      <div class="ob-rec-card">
        <div class="ob-rec-icon">${recInfo.icon}</div>
        <div class="ob-rec-name">${recInfo.name}</div>
        <div class="ob-rec-desc">${recInfo.desc}</div>
        <div class="ob-rec-why">💡 ${rec.reason}</div>
        <div style="display:flex;gap:16px;margin-top:12px;font-size:11px;color:var(--text-3)">
          <span>📦 ${recInfo.modules} modules</span>
          <span>📖 ${recInfo.lessons} lessons</span>
          <span>⏱ ~${recInfo.hours}h</span>
        </div>
      </div>

      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">Or start with a different track:</div>
      <div class="ob-alt-cards">${others.map(id => {
        const info = obTrackInfo(id);
        return `<div class="ob-alt-card" onclick="obFinish('${id}')">
          <div class="ob-alt-icon">${info.icon}</div>
          <div class="ob-alt-name">${info.name}</div>
          <div class="ob-alt-sub">${info.lessons} lessons · ~${info.hours}h</div>
        </div>`;
      }).join('')}</div>`;
    nextLabel = `Start ${recInfo.name} →`;
    // store recommended trackId so obFinish knows what to open
    S._obRecTrack = rec.track;
  }

  return `
    <div class="ob-screen">
      <div style="text-align:center;margin-bottom:20px">
        ${javaLogo(36)}
        <div style="font-size:11px;color:var(--text-3);margin-top:6px;font-weight:700;letter-spacing:.1em;text-transform:uppercase">JavaSense</div>
      </div>
      <div class="ob-card">
        <div class="ob-progress"><div class="ob-progress-fill" style="width:${pct}%"></div></div>
        <div class="ob-header">
          <div class="ob-step-label">${stepLabel}</div>
          <div class="ob-title">${title}</div>
          <div class="ob-subtitle">${subtitle}</div>
        </div>
        <div class="ob-body">${bodyHTML}</div>
        <div class="ob-footer">
          <button class="ob-btn-back" onclick="obBack()" ${backDisabled?'disabled style="visibility:hidden"':''}>← Back</button>
          <div style="display:flex;align-items:center;gap:16px">
            ${step === 3 ? `<button class="ob-btn-skip" onclick="obNext()">Skip</button>` : ''}
            <button class="ob-btn-next" onclick="${step===TOTAL_STEPS?`obFinish(S._obRecTrack)`:'obNext()'}" ${nextDisabled?'disabled':''}>
              ${nextLabel}
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

function obSelect(field, value) {
  S.obData[field] = value;
  render();
}

function obToggleLang(id) {
  const langs = S.obData.languages;
  const idx = langs.indexOf(id);
  if (idx === -1) langs.push(id); else langs.splice(idx, 1);
  render();
}

function obNext() {
  if (S.obStep < 4) { S.obStep++; render(); }
}

function obBack() {
  if (S.obStep > 1) { S.obStep--; render(); }
}

function obFinish(trackId) {
  // save profile + onboarded flag
  mutateData(d => {
    d.onboarded = true;
    d.profile = {
      profession: S.obData.profession,
      experience: S.obData.experience,
      languages:  S.obData.languages,
      recommendedTrack: trackId,
    };
  });
  // navigate to the recommended / chosen track
  S.view    = 'home';
  S.obStep  = 1;
  S.obData  = { profession: null, experience: null, languages: [] };
  if (trackId) {
    selectTrack(trackId);
  } else {
    render();
  }
}

/* ════════════════════════════════════════════════════════════
   RENDER: FULL APP
══════════════════════════════════════════════════════════════ */
function render() {
  if (_cm && _cmLesId) { _editorCode[_cmLesId] = _cm.getValue(); }
  _cm = null; _cmLesId = null;
  const app = document.getElementById('app');

  if (!getData().onboarded) {
    app.innerHTML = renderOnboarding();
    return;
  }

  let sidebarHTML = '';
  let contentHTML = '';

  if (S.view === 'home') {
    sidebarHTML = '';
    contentHTML = renderHome();
  } else {
    sidebarHTML = renderSidebar();
    if (S.view === 'lesson') {
      contentHTML = `<div class="content">${renderLessonShell()}</div>`;
    } else {
      // track overview
      contentHTML = `<div class="content">${renderTrackOverview()}</div>`;
    }
  }

  app.innerHTML = `
    ${renderTopBar()}
    <div class="main-layout">
      ${sidebarHTML}
      ${contentHTML}
    </div>`;

  // Restore search input value
  const si = document.getElementById('searchInput');
  if (si && S.searchQuery) si.value = S.searchQuery;

  requestAnimationFrame(initCM);
}

/* ════════════════════════════════════════════════════════════
   NAVIGATION / ACTIONS
══════════════════════════════════════════════════════════════ */
function goHome() {
  S.view    = 'home';
  S.trackId = null;
  render();
}

function selectTrack(trackId) {
  S.trackId   = trackId;
  S.view      = 'track';
  S.moduleIdx = 0;
  S.lessonIdx = 0;
  S.sidebarOpen = true;
  S.sidebarTab  = 'modules';
  checkAndUpdateStreak();
  render();
}

function navigateToLesson(trackId, modIdx, lesIdx) {
  S.trackId   = trackId;
  S.moduleIdx = modIdx;
  S.lessonIdx = lesIdx;
  S.view      = 'lesson';
  S.sidebarOpen = true;
  closeSearchDropdown();
  S.searchQuery = '';
  checkAndUpdateStreak();
  render();
}

function completeLesson(lessonId, xp) {
  openLessonQuiz(lessonId, xp);
}

function nextLesson() {
  const course = COURSES[S.trackId];
  const mod    = course.modules_data[S.moduleIdx];

  if (S.lessonIdx < (mod.lessons || []).length - 1) {
    S.lessonIdx++;
  } else if (S.moduleIdx < course.modules_data.length - 1) {
    S.moduleIdx++;
    S.lessonIdx = 0;
    S.view = 'track';
    S.expandedMods.add(course.modules_data[S.moduleIdx].id);
  }
  render();
}

function prevLesson() {
  const course = COURSES[S.trackId];

  if (S.lessonIdx > 0) {
    S.lessonIdx--;
    render();
  } else if (S.moduleIdx > 0) {
    S.moduleIdx--;
    const prevMod = course.modules_data[S.moduleIdx];
    S.lessonIdx = Math.max(0, (prevMod.lessons || []).length - 1);
    render();
  }
}

function toggleSidebar() {
  S.sidebarOpen = !S.sidebarOpen;
  render();
}

function toggleMod(modId) {
  if (S.expandedMods.has(modId)) {
    S.expandedMods.delete(modId);
  } else {
    S.expandedMods.add(modId);
  }
  render();
}

function setSidebarTab(tab) {
  S.sidebarTab = tab;
  render();
}

/* ─── SEARCH ────────────────────────────────────────────────── */
let searchDebounce = null;
function onSearch(val) {
  S.searchQuery = val;
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    const dd = document.getElementById('searchDropdown');
    if (dd) { dd.innerHTML = renderSearchDropdown(); dd.classList.add('open'); }
  }, 160);
}
function openSearchDropdown() {
  const dd = document.getElementById('searchDropdown');
  if (dd) dd.classList.add('open');
}

function closeSearchDropdown() {
  setTimeout(() => {
    const dd = document.getElementById('searchDropdown');
    if (dd) dd.classList.remove('open');
  }, 200);
}

/* ─── UTIL ──────────────────────────────────────────────────── */
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

/* ════════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════════ */
(function init() {
  // Seed a tiny XP amount so the bar looks alive on first visit
  const d = getData();
  if (d.xp === 0 && d.completedLessons.length === 0) {
    // Fresh user — nothing to seed, just render
  }

  checkAndUpdateStreak();
  render();

  // Close search on outside click
  document.addEventListener('click', e => {
    const wrap = document.querySelector('.search-wrap');
    if (wrap && !wrap.contains(e.target)) closeSearchDropdown();
  });

})();
