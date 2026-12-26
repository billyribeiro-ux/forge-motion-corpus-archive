var d="https://raw.githubusercontent.com/KhronosGroup/glTF-Render-Fidelity-Generator/refs/heads/main/test/config.json",m="https://api.github.com/repos/gkjohnson/three-gpu-pathtracer/commits?sha=screenshots";(async()=>{let e=document.getElementById("container"),{scenarios:l}=await(await fetch(d)).json(),a=await(await fetch(m)).json(),g=a[0].sha,t=window.location.hash.replace(/^#/,"")||"model-viewer",n=document.querySelector("select");n.value=t,n.addEventListener("change",()=>{window.location.hash=n.value,t=n.value,i()}),document.body.style.visibility="visible";let r=document.querySelector('input[type="checkbox"]');r.addEventListener("change",()=>{r.checked?e.classList.add("large-images"):e.classList.remove("large-images")}),i();function i(){e.innerHTML="",l.forEach(c=>{let o=c.name,h=`https://raw.githubusercontent.com/gkjohnson/three-gpu-pathtracer/${g}/screenshots/golden/${o}.png`,s;t==="prior-commit"?s=`https://raw.githubusercontent.com/gkjohnson/three-gpu-pathtracer/${a[1].sha}/screenshots/golden/${o}.png`:s=`https://media.githubusercontent.com/media/KhronosGroup/glTF-Render-Fidelity-Generator/refs/heads/main/test/goldens/${o}/${t}-golden.webp`,e.innerHTML+=`
				<div>
					<h1>${c.name}</h1>
					<div class="img-wrapper">
						<a href="${h}" target="_blank"><img src="${h}" /></a>
						<a href="${s}" target="_blank"><img src="${s}" /></a>
					</div>
				</div>
			`})}})();
