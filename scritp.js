class Animal {
  #name;
  #species;
  #foodLevel;

  constructor(name, species, foodLevel = 100) {
    this.#name = name;
    this.#species = species;
    this.#foodLevel = foodLevel;
  }

  eat(amount = 10) {
    if (this.#foodLevel < 100) {
      this.#foodLevel = Math.min(100, this.#foodLevel + amount);
      console.log(
        `-> ${this.#name} (${this.#species}) поел(а). Уровень сытости: ${
          this.#foodLevel
        }%`
      );
    } else {
      console.log(
        `-> ${this.#name} уже сыт(а). Уровень сытости: ${this.#foodLevel}%`
      );
    }
  }

  makeSound() {
    throw new Error(
      "Метод 'makeSound()' должен быть реализован в классах-наследниках."
    );
  }

  get foodLevel() {
    return this.#foodLevel;
  }

  get name() {
    return this.#name;
  }

  get species() {
    return this.#species;
  }
}

class Dog extends Animal {
  constructor(name, foodLevel, breed) {
    super(name, "Собака", foodLevel);
    this.breed = breed;
  }

  makeSound() {
    return `${this.name} (${this.breed}) говорит: Гав-гав! 🐕`;
  }
}

class Cat extends Animal {
  constructor(name, foodLevel, furColor) {
    super(name, "Кошка", foodLevel);
    this.furColor = furColor;
  }

  makeSound() {
    return `${this.name} (${this.furColor}) говорит: Мяу-мяу!`;
  }

  scratch() {
    return `${this.name} точит когти. Шшшш...`;
  }
}

class Bird extends Animal {
  constructor(name, foodLevel, canFly) {
    super(name, "Птица", foodLevel);
    this.canFly = canFly;
  }
  makeSound() {
    const canFlyStatus = this.canFly ? "Да" : "Нет";
    return `${this.name} (Летает: ${canFlyStatus}) говорит: Курлык-Курлык!`;
  }
}

const dog = new Dog("Рекс", 90, "Овчарка");
const cat = new Cat("Барсик", 40, "Рыжий");
const bird = new Bird("Кеша", 100, true);

const animals = [dog, cat, bird];

console.log("--- Демонстрация принципов ООП на JavaScript ---");
console.log("-".repeat(45));

animals.forEach((animal) => {
  console.log(`Животное: ${animal.name} (${animal.species})`);

  console.log(`Звук: ${animal.makeSound()}`);

  console.log(`Уровень сытости до еды: ${animal.foodLevel}%`);

  animal.eat(25);

  console.log("-".repeat(45));
});

console.log(cat.scratch());
