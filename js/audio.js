/* Sound English · تشغيل الشرح الصوتي من ملفات مدمجة، والكلام الآلي احتياطي بس */
(function () {
  /* الملفات الصوتية اللي موجودة فعلًا في مجلد audio/ (تتحدّث لما توصل ملفات الشرح) */
  window.AUDIO_LESSONS = ["b1", "b2", "b3"];

  /* نص الشرح لكل درس: بيُستخدم احتياطي لو ملف الصوت مش موجود، وبيتقال بالكلام الآلي */
  window.NARRATION = {
    "b1": "أهلاً بيك في أول درس. كل حرف إنجليزي ليه حاجتين: اسم، وصوت. الاسم بنقوله وإحنا بنعدّ الحروف، لكن الصوت هو اللي بنسمعه في الكلمة. خد حرف B: اسمه «بي»، لكن صوته في الكلمة «ب» بس. يعني كلمة ball مش بنقولها «بي-أل»، بنقولها «بول». وعشان كده إحنا هنا بنتعلم الأصوات مش أسماء الحروف. لما تعرف الصوت، تقدر تقرا أي كلمة جديدة لوحدك.",
    "b2": "الدرس ده عن الحروف الكبيرة والصغيرة. كل حرف إنجليزي ليه شكلين: واحد كبير بنسميه Capital، وواحد صغير. الكبير بنبدأ بيه الجملة والأسماء، والصغير باقي الكلمة. مثلاً كلمة cat كلها صغيرة، لكن Cairo أول حرف فيها كبير والباقي صغير. في القراءة هتشوف الشكلين مع بعض، فخد بالك: A و a نفس الحرف بالظبط، مش حرفين مختلفين.",
    "b3": "دلوقتي الحروف المتحركة والساكنة. الحروف المتحركة خمسة: a, e, i, o, u، وأحياناً الـ y بيشتغل زيهم. الباقي كله حروف ساكنة. والحرف المتحرك هو روح الكلمة، وكل مقطع في الكلمة لازم يكون فيه حركة. مثلاً cat فيها حركة واحدة، فهي مقطع واحد. أما pencil فيها حركتين، e و i، فبالتالي مقطعين."
};

  var AUDIO = {
    el: null, id: null,
    has: function (id) { return (window.AUDIO_LESSONS || []).indexOf(id) >= 0; },
    src: function (id) { return 'audio/' + id + '.mp3'; },
    play: function (id, onEnd) {
      if (!this.has(id)) return false;
      this.stop();
      var a = new Audio(this.src(id));
      a.preload = 'auto';
      var self = this;
      a.onended = function () { if (self.el === a) { self.el = null; self.id = null; } if (onEnd) onEnd('ok'); };
      a.onerror = function () { if (self.el === a) { self.el = null; self.id = null; } if (onEnd) onEnd('error'); };
      this.el = a; this.id = id;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    },
    stop: function () {
      if (this.el) { try { this.el.pause(); this.el.currentTime = 0; } catch (e) {} }
      this.el = null; this.id = null;
    }
  };
  window.AUDIO = AUDIO;
})();
