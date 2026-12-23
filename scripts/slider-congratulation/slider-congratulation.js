export class SliderCongratulation {
  selectors = {
    button: '[data-js-slider-button]',
    text: '[data-js-slider-text]',
  }

  paragraphs = [
    'Ты лучшее ничтожество на планете',
    'Самый лучший ротоприемник на диком западе',
    'Бесподобный сосатель в поднебесье',
    'Зверовой тузорван',
    'Мега супер пупер надзиратель какашек',
    'Пиздатый черный мальчик',
    'Жирный',
    'Созревший полуфабрикат куриного помета',
    'Лучший друг❤️',
    'С днем рождения nigaaaaaaa🎁🧧🍻',
  ]

  currentIndex = 0

  constructor() {
    this.textElement = document.querySelector(this.selectors.text)
    this.onBind()
  }

  switchParagraph(step) {
    const { length } = this.paragraphs

    this.currentIndex = (this.currentIndex + step + length) % length
    this.textElement.textContent = this.paragraphs[this.currentIndex]

    console.log(this.currentIndex)
  }

  onBind() {
    document.addEventListener('click', ({ target }) => {
      const button = target.closest(this.selectors.button)

      if (button) {
        this.switchParagraph(Number(button.dataset.jsSliderButton))
      }
    })
  }
}