/**
 * Letter Popup - Birthday Letter Modal
 */
export class LetterPopup {
      constructor() {
            this.modal = document.getElementById('letter-modal');
            this.closeBtn = document.getElementById('close-letter');
            this.confettiContainer = document.getElementById('confetti-container');

            this.setupEventListeners();
      }

      setupEventListeners() {
            this.closeBtn.addEventListener('click', () => this.hide());
            this.modal.querySelector('.letter-backdrop').addEventListener('click', () => this.hide());
      }

      show() {
            this.modal.classList.remove('hidden');
            setTimeout(() => {
                  this.modal.classList.add('show');
            }, 10);

            this.createConfetti();
      }

      hide() {
            this.modal.classList.remove('show');
            setTimeout(() => {
                  this.modal.classList.add('hidden');
            }, 500);
      }

      createConfetti() {
            const colors = ['#c41e3a', '#ffd700', '#00d4ff', '#bd00ff', '#228b22', '#ff6b6b'];
            const shapes = ['❄️', '⭐', '🎄', '🎁', '✨', '💫'];

            for (let i = 0; i < 50; i++) {
                  setTimeout(() => {
                        const confetti = document.createElement('div');
                        confetti.className = 'confetti';
                        confetti.style.left = Math.random() * 100 + '%';
                        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                        confetti.style.animationDelay = Math.random() * 0.5 + 's';

                        if (Math.random() > 0.5) {
                              confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
                              confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
                        } else {
                              confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                              confetti.style.width = (Math.random() * 10 + 5) + 'px';
                              confetti.style.height = confetti.style.width;
                              confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                        }

                        this.confettiContainer.appendChild(confetti);

                        setTimeout(() => confetti.remove(), 3500);
                  }, i * 50);
            }
      }
}
