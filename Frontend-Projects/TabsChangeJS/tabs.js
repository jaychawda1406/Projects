const tabNav = document.querySelector('.tabs-nav');

tabNav.addEventListener("click", (e) => {
  const changeBtn = e.target.closest(".tab-btn");
  if (!changeBtn) return;

  // 1. Pehle se active button aur content ko find karo
  const activeBtn = tabNav.querySelector('.tab-btn.active');
  const activeContent = document.querySelector('.tab-content.active');

  // 2. Naya clicked tab ka content find karo (data-tab attribute se)
  const targetId = changeBtn.dataset.tab;
  const nextContent = document.getElementById(targetId);

  // Agar same tab par click kiya hai to kuch mat karo
  if (changeBtn === activeBtn) return;

  // 3. Purane wale se 'active' class hatao (hide ho jayega)
  activeBtn?.classList.remove('active');
  activeContent?.classList.remove('active');

  // 4. Naye wale mein 'active' class lagao (show ho jayega)
  changeBtn.classList.add('active');
  nextContent?.classList.add('active');
});