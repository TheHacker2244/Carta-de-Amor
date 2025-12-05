document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    const openButton = document.getElementById('openButton');
    const closeButton = document.getElementById('closeButton');
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    const centralHeart = document.getElementById('centralHeart');
    const mainTitle = document.getElementById('mainTitle');

            
    const messages = [
 { 
                    title: "Te amo en todos los idiomas...", 
                    love: "Te amo", 
                    full: "Te amo en todos los idiomas y en todas las vidas que me queden por vivir. Eres mi única constante en este universo infinito. ¡Siempre tuyo, ❤️ mi amor eterno!" 
                },
                { 
                    title: "I love you in all languages...", 
                    love: "I love you", 
                    full: "I love you in every language and in all the lives I have left to live. You are my only constant in this infinite universe. Forever yours, ❤️ my eternal love!" 
                },
                { 
                    title: "Je t'aime dans toutes les langues...", 
                    love: "Je t'aime", 
                    full: "Je t'aime dans toutes les langues et dans toutes les vies qu'il me reste à vivre. Tu es ma seule constante dans cet univers infini. À toi pour toujours, ❤️ mon amour éternel !" 
                },
                { 
                    title: "Eu te amo em todos os idiomas...", 
                    love: "Eu te amo", 
                    full: "Eu te amo em todos os idiomas e em todas as vidas que me restam. Você é minha única constante neste universo infinito. Para sempre teu, ❤️ meu amor eterno!" 
                },
                { 
                    title: "Ti amo in tutte le lingue...", 
                    love: "Ti amo", 
                    full: "Ti amo in tutte le lingue e in tutte le vite che mi restano da vivere. Sei la mia unica constante in questo universo infinito. Per sempre tuo, ❤️ amore mio eterno!" 
                },
                { 
                    title: "Ich liebe dich in allen Sprachen...", 
                    love: "Ich liebe dich", 
                    full: "Ich liebe dich in allen Sprachen und in all den Leben, die mir noch bleiben. Du bist meine einzige Konstante in diesem unendlichen Universum. Für immer dein, ❤️ meine ewige Liebe!" 
                },
                { 
                    title: "愛してる、全ての言語で...", 
                    love: "愛してる", 
                    full: "愛してる、全ての言語で、残りの全ての人生で。あなたはこの無限の宇宙で私の唯一の不変です。永遠にあなたのもの、❤️ 私の永遠の愛！" 
                },
                { 
                    title: "Я люблю тебя на всех языках...", 
                    love: "Я тебя люблю", 
                    full: "Я люблю тебя на всех языках и во всех жизнях, которые мне осталось прожить. Ты — моя единственная константа в этой бесконечной вселенной. Навсегда твой, ❤️ моя вечная любовь!" 
                }
            ];
            
            
            let currentMessageIndex = 0;

            function updateLetter() {
                const message = messages[currentMessageIndex];
                
               
                letterContent.querySelector('h2').textContent = message.title;
                letterContent.querySelector('p').textContent = message.full;

                letterContent.style.height = 'auto'; 
                
                setTimeout(() => {
                    const contentHeight = letterContent.scrollHeight;
                    envelope.style.height = `${contentHeight + 40}px`; 
                    letterContent.style.transform = `translateY(${envelope.offsetHeight - 10}px)`;
                    if (envelope.classList.contains('open')) {
                        letterContent.style.transform = `translateY(10px)`;
                    }

                }, 50);

                currentMessageIndex = (currentMessageIndex + 1) % messages.length;
            }

            function openEnvelope() {
                if (!envelope.classList.contains('open')) {
                    envelope.classList.add('open');
                    updateLetter(); 

                    centralHeart.classList.add('opacity-0');
                    mainTitle.classList.add('opacity-0');
                    
                    setTimeout(() => {
                        letterContent.style.transform = `translateY(10px)`;
                    }, 100);
                }
            }

            function closeEnvelope() {
                if (envelope.classList.contains('open')) {
                    letterContent.style.transform = `translateY(${envelope.offsetHeight - 10}px)`;

                    setTimeout(() => {
                        envelope.classList.remove('open');
                        
                        envelope.style.height = '200px'; 
                        
                        centralHeart.classList.remove('opacity-0');
                        mainTitle.classList.remove('opacity-0');

                    }, 400); 
                }
            }

            openButton.addEventListener('click', openEnvelope);
            closeButton.addEventListener('click', closeEnvelope);

            updateLetter(); 

            let width, height;
            const fontSize = 16;
            let columns;
            let drops = [];
            
            const loveChars = messages.map(m => m.love).join('').split('');
            
            function getRandomLoveChar() {
                return loveChars[Math.floor(Math.random() * loveChars.length)];
            }

            function initializeCanvas() {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;

                columns = Math.floor(width / fontSize);
                drops = [];
                for (let i = 0; i < columns; i++) {
                    drops[i] = 1; 
                }
            }

            function draw() {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
                ctx.fillRect(0, 0, width, height);

                ctx.fillStyle = '#ff85a2'; 
                ctx.font = `${fontSize}px monospace`;

                for (let i = 0; i < drops.length; i++) {
                    const x = i * fontSize;
                    const y = drops[i] * fontSize;

                    const text = getRandomLoveChar();

                    ctx.fillText(text, x, y);

                    if (y > height || Math.random() > 0.98) {
                        drops[i] = 0;
                    }
                    
                    drops[i]++;
                }
            }

            
            setInterval(draw, 50);

           
            window.addEventListener('resize', initializeCanvas);

            initializeCanvas();
        });