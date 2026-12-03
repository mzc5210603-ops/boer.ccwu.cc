/* PROMPTIVA */
(function(){
  'use strict';
  var $=function(s){return document.querySelector(s)};

  var STYLES=['photorealistic','cinematic','anime','oil painting','watercolor','3D render','pixel art','line art','ink wash','fantasy art'];
  var LIGHTS=['golden hour','soft studio light','rim lighting','volumetric fog','neon glow','dappled sunlight','moonlight','dramatic shadows'];
  var INSPIRE=[
    'a crystalline jellyfish floating in a dark ocean, bioluminescent',
    'an old librarian surrounded by floating books, warm candlelight',
    'a samurai standing in bamboo forest, mist, morning light',
    'a retro-futuristic city street after rain, neon reflections',
    'a porcelain fox statue on mossy stone, misty forest'
  ];

  function chips(id,arr){
    var box=$(id),html='';
    arr.forEach(function(x,i){html+='<span class="chip" data-v="'+x+'">'+x+'</span>'});
    box.innerHTML=html;
    Array.prototype.forEach.call(box.children,function(c){
      c.addEventListener('click',function(){c.classList.toggle('on');update()});
    });
  }
  chips('#styleChips',STYLES);
  chips('#lightChips',LIGHTS);
  $('#inspire').innerHTML=INSPIRE.map(function(x){return '<div class="tip" data-t="'+x.replace(/"/g,'&quot;')+'">'+x+'</div>'}).join('');
  Array.prototype.forEach.call(document.querySelectorAll('.tip'),function(t){
    t.addEventListener('click',function(){
      var parts=t.getAttribute('data-t').split(', ');
      $('#fSubject').value=parts[0]||'';
      $('#fScene').value=parts.slice(1).join(', ');
      update();
    });
  });

  function selected(id){
    return Array.prototype.map.call($(id).children,function(c){return c.classList.contains('on')?c.getAttribute('data-v'):null}).filter(Boolean);
  }
  function update(){
    var parts=[];
    var s=$('#fSubject').value.trim(), sc=$('#fScene').value.trim();
    if(s)parts.push(s);
    if(sc)parts.push(sc);
    var styles=selected('#styleChips'); if(styles.length)parts.push(styles.join(', '));
    var lights=selected('#lightChips'); if(lights.length)parts.push(lights.join(', '));
    parts.push($('#fRatio').value,$('#fStyl').value,$('#fVer').value);
    $('#promptOut').textContent=parts.join(', ');
  }
  ['#fSubject','#fScene','#fRatio','#fStyl','#fVer'].forEach(function(id){$(id).addEventListener('input',update)});
  $('#copyBtn').addEventListener('click',function(){
    var t=$('#promptOut').textContent;
    if(!t)return;
    var b=this,old=b.textContent;
    var done=function(){b.textContent='已复制';setTimeout(function(){b.textContent=old},1200)};
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,function(){fb(t,done)});else fb(t,done);
  });
  function fb(t,cb){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');cb()}catch(e){}document.body.removeChild(ta)}
  update();
})();
