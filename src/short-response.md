# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("circle");
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super("square");
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

Even though every class has its own `getArea()` method, they have different functionality. **Polymorphism** makes this possible because every **Subclass** shares the same interface as its **Superclass**. Every `Shape`'s child inherits the `getArea()` method and **overrides** it such that every child's `getArea()` has its own logic. This allows the `.reduce` HOM to treat all objects equallly, calling `getArea()` without checking their specific type.

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() {
    return `Playing media: ${this.title}`;
  }
}

class Song {
  constructor(title, artist) {
    this.title = title;
    this.artist = artist;
  }
  playSong() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playPodcast() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3"),
];

playlist.forEach((item) => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else {
    console.log(item.play());
  }
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2

1. First, I would use inheritance in `Song` and `Podcast`, extending the `Media` **Superclass**. Then, in their constructor I would pass in `title` to the `Media` constructor by writing `super(title)` to initialize `this.title` in the `Media` class. Lastly, I would only have one method called `play()` so that every **Subclass** can be **override** that method with different functionality.

2. Now that every class has its own `play()` method, I can print them with individually without the need to verify if the current item is an `instanceof` a class. **Polymorphism** allows us to treat all objects equally as they share the same **interface**.

```js
playlist.forEach((item) => {
  console.log(item.play());
});
```

3. If I wanted to add a `Video` class, I would extend from the `Media` class, then pass in a `title` and `creator` to the constructor and call `super(title)`. Then I would add a `play()` method that returns `Now playing ${this.video}, created by ${this.creator}`. <br>
   With these implementations, I woulnd't need to check if an instance of the `Video` class is an instance of the class to print it. Since they all share the same overriden method, it would be easier to print each one. The original code would need a new `else if (item instanceof Video)`. The improved and updated version does not require any changes to the loop.

### Fix:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() {
    return `Playing media: ${this.title}`;
  }
}

class Song extends Media {
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3"),
];

playlist.forEach((item) => {
  console.log(item.play());
});
```
