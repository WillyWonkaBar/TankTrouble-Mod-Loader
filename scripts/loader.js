window.addEventListener
(
	"__Mod_Loader",
	(event) =>
	{
		var mods = JSON.parse(event.detail);
		fetch(document.querySelector("[src^='/build/js/index-']")?.src)
		.then
		(
			(response) => 
			{
				if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
				return response.text()
			}
		)
		.then
		(
			(text) => 
			{
				// TODO: Do this with all classes.
				var replacements = 
				{
					"Caches":								RegExp("([A-Za-z$]+)\\.getPlayerDetailsCache\\(\\)", "g").exec(text)[1],
					"TankTrouble":						RegExp("([A-Za-z$]+)\\.ErrorBox.show\\(", "g").exec(text)[1],
					"GameManager":					RegExp("([A-Za-z$]+)\\.disableGameInput\\(\\)").exec(text)[1],
					"Backend":								RegExp("=>([A-Za-z$]+)\\.getPlayerDetails\\(").exec(text)[1],
					"ClientManager":					RegExp("\\.achievementUnlockNotification\\),([A-Za-z$]+)\\.getClient\\(\\)").exec(text)[1],
					"Content":								RegExp("\\.WallOfFame\\.init\\(\\),([A-Za-z$]+)\\.init\\(\\)").exec(text)[1],
					"UIConstants":						RegExp(",([A-Za-z$]+)\\.TANK_UNAVAILABLE_COLOUR").exec(text)[1],
					"Constants":							RegExp("([A-Za-z$]+)\\.EMBLEM_TYPES\\.TERMINATOR").exec(text)[1],
					"Game":									RegExp("([A-Za-z$]+)\\.UIMenuState=").exec(text)[1],
					"Utils":									RegExp("([A-Za-z$]+)\\.addOverlayFormRow\\(").exec(text)[1],
					"OverlayManager":				RegExp("([A-Za-z$]+)\\.replacePotentialOverlay\\(").exec(text)[1],
					"UIGameState":						RegExp("\\s([A-Za-z$]+)=class{gameController=").exec(text)[1],
					"Users":									RegExp("([A-Za-z$]+)\\.getGuestPlayerIds\\(").exec(text)[1],
					"TTClient":							RegExp("([A-Za-z$]+)\\.EVENTS\\.CHAT_REPORTED:").exec(text)[1],
					"GameMode":							RegExp("([A-Za-z$]+)=class\\{mode=").exec(text)[1],
					"GameController":				RegExp("new ([A-Za-z$]+)\\(new [A-Za-z$]+,!1,!1,!1").exec(text)[1],
					"PlayerDetails":					RegExp("([A-Za-z$]+)\\.withObject\\([A-Za-z$]+\\);this.playerDetailsCache").exec(text)[1],
					"TimerCountdownCounter":	RegExp("([A-Za-z$]+)\\.createInitialCounterState\\(").exec(text)[1],
					"GameModel":						RegExp("([A-Za-z$]+)\\._STATES\\.BETWEEN_ROUNDS:").exec(text)[1],
					"Maze":									RegExp("([A-Za-z$]+)\\.withObject\\([A-Za-z$]+\\),[A-Za-z$]+=this.gameManager").exec(text)[1],
					"ScoreState":						RegExp("this\\.data\\.scoreStates\\.map\\([A-Za-z$]=>([A-Za-z$]+).withObject").exec(text)[1],
					"IdGenerator":						RegExp("([A-Za-z$]+)\\.generate\\(\"b\"\\)").exec(text)[1],
					"BulletWeapon":					RegExp("([A-Za-z$]+)\\.createInitialWeaponState\\([A-Za-z$]+\\.generate\\(\"bw\"\\),[A-Za-z$]+,[A-Za-z$]+\\.BULLET_AMMO_COUNT\\)").exec(text)[1],
					"RoundModel":						RegExp("case ([A-Za-z$]+)\\._EVENTS\\.ROUND_CREATED:").exec(text)[1],
					"ProjectileState":				RegExp("getProjectileStates\\([A-Za-z$]+\\){return\\[([A-Za-z$]+)\\.withState\\(").exec(text)[1]
				}

				// Debugging
				console.log(replacements);
				
				for(mod of mods) 
				{
					if(mod == undefined|| !mod.enabled)
					{
						console.log(`Skipped mod: %c${mod.title}`, `color: red`);
						continue;
					}
					
					for(k in replacements)
					{
						var regex = new RegExp(`\\b${k}\\.`, "g");
						mod.script = mod.script.replace(regex, `${replacements[k]}.`);
						regex = new RegExp(`<\\b${k}>`, "g");
						mod.script = mod.script.replace(regex, `${replacements[k]}`);
					}
					console.log(`Loaded mod: %c${mod.title}`, `color: lime`);
					text += `\n${mod.script}`;
					//console.log(mod.script);
				}

				localStorage.setItem("_tt-index.js", text);
				localStorage.setItem("__", true);
				//console.log(localStorage.getItem("_tt-index.js"));
			}
		);
	}
)
/*

 */