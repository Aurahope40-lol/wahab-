
if(localStorage.getItem('dark-mode')==='enabled') document.body.classList.add('dark-mode');

function toggleDarkMode(){
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('dark-mode', document.body.classList.contains('dark-mode')?'enabled':'disabled');
}

// Quiz questions
const quizzes = {
  biology:[{q:"Basic unit of life?",a:["Cell","Atom","Molecule","Organ"],correct:0},{q:"Organ pumps blood?",a:["Liver","Heart","Kidney","Lung"],correct:1},{q:"Photosynthesis site?",a:["Chloroplast","Nucleus","Mitochondria","Ribosome"],correct:0},{q:"DNA stands for?",a:["Deoxyribonucleic acid","Ribonucleic acid","Protein","Carbohydrate"],correct:0},{q:"Humans chromosomes?",a:["46","23","44","24"],correct:0},{q:"Cells fight infection?",a:["Red","White","Platelets","Plasma"],correct:1},{q:"Largest organ?",a:["Skin","Heart","Liver","Brain"],correct:0},{q:"Digestion starts?",a:["Stomach","Mouth","Esophagus","Small intestine"],correct:1},{q:"Plant growth hormone?",a:["Auxin","Adrenaline","Insulin","Cortisol"],correct:0},{q:"Gas exchange organ?",a:["Lung","Heart","Liver","Kidney"],correct:0}],
  physics:[{q:"Unit of force?",a:["Newton","Joule","Pascal","Watt"],correct:0},{q:"Speed formula?",a:["v=d/t","v=t/d","v=d*t","v+t=d"],correct:0},{q:"Gravity accel?",a:["9.8 m/s²","10 m/s²","9.8 km/s²","8 m/s²"],correct:0},{q:"Unit energy?",a:["Joule","Watt","Newton","Volt"],correct:0},{q:"Light speed?",a:["3x10^8 m/s","3x10^6","3x10^5","3x10^7"],correct:0},{q:"Ohm's law?",a:["V=IR","V+IR","I=V+R","R=VI"],correct:0},{q:"Magnet unit?",a:["Tesla","Ampere","Henry","Coulomb"],correct:0},{q:"Pressure unit?",a:["Pascal","Newton","Watt","Volt"],correct:0},{q:"Work formula?",a:["W=F*d","W=F+d","W=F/d","W=F*d²"],correct:0},{q:"Electron charge?",a:["-1.6e-19 C","+1.6e-19 C","0","1 C"],correct:0}],
  math:[{q:"2+2=?",a:["3","4","5","6"],correct:1},{q:"√16=?",a:["2","4","8","6"],correct:1},{q:"5x6=?",a:["30","11","25","35"],correct:0},{q:"10/2=?",a:["2","4","5","6"],correct:2},{q:"2x=10,x=?",a:["5","2","10","12"],correct:0},{q:"π≈?",a:["3.14","2.14","3.41","4.13"],correct:0},{q:"7+8=?",a:["14","15","16","17"],correct:1},{q:"9-3=?",a:["5","6","7","8"],correct:1},{q:"10x0=?",a:["0","1","10","100"],correct:0},{q:"Factor of 12?",a:["3","5","7","11"],correct:0}],
  english:[{q:"Synonym 'Happy'?",a:["Sad","Joyful","Angry","Tired"],correct:1},{q:"Antonym 'Good'?",a:["Bad","Nice","Kind","Great"],correct:0},{q:"Correct spelling?",a:["Recieve","Receive","Recive","Receve"],correct:1},{q:"Plural 'Child'?",a:["Childs","Children","Childes","Child"],correct:1},{q:"Verb 'She runs fast'?",a:["She","Runs","Fast","None"],correct:1},{q:"Adjective 'Red car'?",a:["Red","Car","None","Both"],correct:0},{q:"Conjunction 'I and you'?",a:["I","And","You","None"],correct:1},{q:"Opposite 'Night'?",a:["Day","Moon","Dark","Light"],correct:0},{q:"Synonym 'Big'?",a:["Large","Small","Tiny","Little"],correct:0},{q:"Plural 'Mouse'?",a:["Mouses","Mice","Mouse","Meese"],correct:1}],
  history:[{q:"First USA president?",a:["George Washington","Abraham Lincoln","Thomas Jefferson","John Adams"],correct:0},{q:"WWII start year?",a:["1939","1914","1945","1930"],correct:0},{q:"Great Wall country?",a:["China","India","Egypt","Japan"],correct:0},{q:"Discoverer of America?",a:["Columbus","Magellan","Vasco","Cook"],correct:0},{q:"French Revolution?",a:["1789","1776","1800","1799"],correct:0},{q:"Famous Pharaoh?",a:["Tutankhamun","Cleopatra","Ramses","Akhenaten"],correct:0},{q:"Industrial Revolution?",a:["18th century","19th century","17th century","20th century"],correct:0},{q:"Renaissance start?",a:["Italy","France","Germany","England"],correct:0},{q:"Cold War?",a:["USA & USSR","USA & UK","France & Germany","China & Japan"],correct:0},{q:"Declaration of Independence?",a:["1776","1789","1800","1750"],correct:0}]
};

let currentQuiz=[],currentIndex=0,score=0,currentCategory='';

function startQuiz(category){
  currentCategory=category;
  currentQuiz=quizzes[category]; currentIndex=0; score=0;
  document.getElementById('quiz-modal').style.display='flex';
  document.getElementById('next-btn').style.display='none';
  document.getElementById('score').innerText='';
  showQuestion();
}

function closeQuiz(){document.getElementById('quiz-modal').style.display='none';}

function showQuestion(){
  if(currentIndex >= currentQuiz.length){
    document.getElementById('quiz-container').innerHTML = `
      <div class="result-box">Your Marks: ${score}/${currentQuiz.length}</div>
      <button class="restart-btn" id="retry-btn">Retry Quiz</button>
      <button class="restart-btn" onclick="closeQuiz()">Close</button>
    `;
    document.getElementById('retry-btn').addEventListener('click', function(){
      currentIndex = 0; score = 0;
      document.getElementById('quiz-container').innerHTML = `
        <div class="progress" id="quiz-progress"></div>
        <div class="question" id="question-text"></div>
        <div class="options" id="options-container"></div>
        <button id="next-btn" style="display:none;margin-top:20px;padding:10px 20px;">Next</button>
        <div class="score" id="score"></div>
      `;
      showQuestion();
    });
    return;
  }

  let q = currentQuiz[currentIndex];
  document.getElementById('quiz-progress').innerText = `Question ${currentIndex+1} of ${currentQuiz.length}`;
  document.getElementById('question-text').innerText = q.q;
  let optionsHtml = '';
  q.a.forEach((option,i) => optionsHtml += `<button onclick="selectOption(this,${i})">${option}</button>`);
  document.getElementById('options-container').innerHTML = optionsHtml;
}

function selectOption(btn,index){
  let correctIndex=currentQuiz[currentIndex].correct;
  if(index===correctIndex) btn.classList.add('correct'),score++;
  else btn.classList.add('incorrect'),
       document.querySelectorAll('#options-container button')[correctIndex].classList.add('correct');
  document.querySelectorAll('#options-container button').forEach(b=>b.disabled=true);
  const nextBtn=document.getElementById('next-btn');
  nextBtn.style.display='inline-block';
  nextBtn.onclick=()=>{nextBtn.style.display='none'; currentIndex++; showQuestion();}
}
