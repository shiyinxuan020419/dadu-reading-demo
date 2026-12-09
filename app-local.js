// Generated from app.mjs for direct file access.
(function() {
	//#region outputs/dadu-reading/curriculum.mjs
	const storyTitle = "会拐弯的纸船";
	const video = "media/paper-boat.mp4";
	const point$1 = (id, label, ...patterns) => ({
		id,
		label,
		patterns
	});
	const options = (...labels) => labels.map((text, index) => ({
		id: "abcd"[index],
		text
	}));
	const evidence = (...paragraphNumbers) => paragraphNumbers.map((number) => `p${number}`);
	const paperBoat = point$1("paper-boat", "一只纸船", /纸船|纸做的船|纸折的船/);
	const leaves = point$1("leaves", "落叶堵住了水沟", /(?:落叶|树叶|叶子|枯叶).{0,12}(?:堵|拦|挡|堆|挤|卡|塞)/, /(?:堵|拦|挡|堆|挤|卡|塞).{0,12}(?:落叶|树叶|叶子|枯叶)/);
	const waterBefore = point$1("water-before", "落叶前面有积水", /(?:叶.{0,5}前|前面|上游)[^，。；,.!?]{0,13}(?:积|聚|涨|高|慢|停|多|堆|打转)/, /(?:积水|水[^，。；,.!?]{0,7}(?:高|涨|多|聚|停|打转))[^，。；,.!?]{0,9}(?:叶.{0,4}前|前面|上游)/);
	const waterAfter = point$1("water-after", "落叶后面的水浅或几乎不流", /(?:叶.{0,5}后|后面|下游)[^，。；,.!?]{0,14}(?:浅|干|少|慢|细|几乎|没.{0,3}流|露出)/, /(?:水|水声)[^，。；,.!?]{0,5}(?:浅|细|没了|停了)[^，。；,.!?]{0,8}(?:后面|下游)/);
	const clearLeaves = point$1("clear-leaves", "用树枝拨开落叶", /(?:拨|挑|移|扫|清|挪|拿|去).{0,10}(?:落叶|树叶|叶子|枯叶)/, /(?:落叶|树叶|叶子|枯叶).{0,10}(?:拨|挑|移|扫|清|挪|拿|去)/, /树枝.{0,6}(?:拨|挑|移|清|推|弄)开/);
	const waterFlows = point$1("water-flows", "水重新流动", /水.{0,15}(?:流.{0,5}(?:动|过去|起来|下去|走|开|通)|顺着|推着|托着|畅通|往下淌)/, /(?:顺|随着|随|借着|借).{0,4}(?:水|水流).{0,8}(?:漂|过|拐)/);
	const boatTurns = point$1("boat-turns", "纸船随水漂过弯道", /船.{0,12}(?:拐|过|漂走|漂了|动了|走了|继续|绕)/, /(?:推|托|带)着.{0,3}船/);
	const pushOption = point$1("push-option", "阿禾提议用树枝推纸船", /推.{0,6}(?:纸)?船/, /把.{0,4}(?:纸)?船.{0,5}推/);
	const directCause = point$1("direct-cause", "纸船借水流往前漂", /(?:纸)?船.{0,12}(?:借|靠|要|需要|跟着|随|得有).{0,7}(?:水|流)/, /水.{0,13}(?:推|带|托|带动|带着|能让).{0,9}(?:纸)?船/, /纸船.{0,10}(?:是|被).{0,8}水.{0,4}(?:推|托|带)/);
	const lookFirst = point$1("look-first", "先观察现象并找原因", /(?:先|先要|先去).{0,10}(?:看|观察|找|弄清|想|查|辨)/, /(?:观察|找原因|查原因|看.{0,4}原因).{0,15}(?:再|才|后)/);
	const actNext = point$1("act-next", "根据看到的原因动手解决", /(?:再|才|以后|之后|然后).{0,14}(?:动手|解决|做|想办法|处理|清|修|拨|行动|对症)/, /(?:根据|照着|针对).{0,10}(?:原因|证据|问题|线索).{0,10}(?:做|处理|解决|动手|行动|想办法)/);
	function paragraph(band, number, text) {
		return {
			id: `p${number}`,
			text,
			audio: `media/grade-${band}-p${number}.mp3`
		};
	}
	const boatQuestionFigure = {
		src: "media/question-paper-boat.webp",
		alt: "花园水沟弯道上的一只黄色纸船"
	};
	function question(id, prompt, topicId, paragraphIds, points, hint, model, explanation, choices, correctOption, figure) {
		const common = {
			id,
			prompt,
			topicId,
			evidence: paragraphIds,
			points,
			hint,
			model,
			explanation
		};
		if (figure) common.figure = figure;
		return choices ? {
			...common,
			options: options(...choices),
			correctOption
		} : common;
	}
	const readingCues = {
		launch: "雨停了，林溪在花园边蹲下来。",
		stuck: "几片落叶挤在水沟拐弯的地方。",
		turn: "你看，水沟里的水又流起来了。"
	};
	function node(id, label, start, end, questionText, paragraphIds, points, hint, model) {
		return {
			id,
			label,
			start,
			end,
			question: questionText,
			readingCue: readingCues[id],
			evidence: paragraphIds,
			points,
			hint,
			model
		};
	}
	const elementaryTopics = [{
		id: "find",
		title: "回到原文找答案",
		method: "先看看题目问的是谁、在哪里，还是做了什么。找到写这件事的那一句，再用自己的话回答。",
		example: "问「纸船是什么颜色」，就到第一段找写纸船的那句话。",
		question: "阿禾想怎么帮纸船过去？",
		points: [pushOption],
		hint: "找一找第二段里阿禾说的话。",
		model: "阿禾想用树枝推纸船。"
	}, {
		id: "cause",
		title: "说清事情的原因",
		method: "先说发生了什么，再想它为什么发生。可以用「因为……所以……」把两件事连起来。",
		example: "因为树叶堵住了水沟，所以纸船卡住了。",
		question: "林溪拨开落叶以后，水和纸船有什么变化？",
		points: [waterFlows, boatTurns],
		hint: "找一找最后一段里树叶拨开以后的画面。",
		model: "水又流起来了，托着纸船漂过了弯。"
	}];
	const middleTopics = [{
		id: "evidence",
		title: "从原文找证据",
		method: "先圈出题目追问的事情，再回到原文找能支持答案的细节。问「哪两处」时，把两条线索分别说清。",
		example: "「落叶前的水越积越高」和「落叶后只剩一层浅水」写的是落叶两侧的不同景象。",
		question: "哪两处水流的细节，让林溪知道是落叶堵住了水沟？",
		points: [waterBefore, waterAfter],
		hint: "回到第二段，分别说说落叶前面、后面的水。",
		model: "落叶前的水越积越高，落叶后只剩一层浅水。"
	}, {
		id: "cause",
		title: "把原因和结果连起来",
		method: "先找直接原因，再看人物的做法怎样改变了原因。答题时把变化和结果都写出来。",
		example: "林溪拨开落叶，水沟通了，纸船就能随水拐过弯。",
		question: "林溪为什么拨落叶？请把她的做法和纸船最后的变化连起来。",
		points: [
			clearLeaves,
			waterFlows,
			boatTurns
		],
		hint: "可以用「她拨开……让……于是……」说一遍。",
		model: "她拨开落叶，让水重新流起来，纸船就借着水漂过了弯。"
	}];
	const advancedTopics = [{
		id: "evidence",
		title: "用多处细节支撑推断",
		method: "把文中直接写出的现象与自己推出的结论分开。列出两处相关现象，再解释它们合在一起说明了什么。",
		example: "上游积水和下游水浅形成反差，结合横在沟里的落叶，可以推断水流在弯道受阻。",
		question: "用落叶两侧各一处细节，说明为什么可以推断水流在这里受阻。",
		points: [
			waterBefore,
			waterAfter,
			leaves
		],
		hint: "先把落叶两侧写成一组对比，再说这组对比指向什么原因。",
		model: "落叶前的水越积越高，下游的水浅得露出石子，两处对比说明落叶堵住了水沟。"
	}, {
		id: "cause",
		title: "从做法概括阅读启示",
		method: "先找人物改变做法的关键，再概括其中可以迁移的办法。用文中的行动支持概括。",
		example: "林溪通过水位反差找到阻水点，再去拨开落叶。把这个行动概括一下，就是先找原因，再解决问题。",
		question: "用自己的话概括林溪的解题办法。先做什么，再做什么？",
		points: [lookFirst, actNext],
		hint: "想想她在拿起树枝前做了什么，拿起后又为什么要去拨树叶。",
		model: "先观察现象找出原因，再针对原因动手解决。"
	}];
	const lessons = [
		{
			id: "paper-boat-12",
			version: 1,
			grades: [1, 2],
			title: storyTitle,
			subtitle: "读一读纸船遇到的难题，找找它过弯的办法。",
			video,
			openingQuestion: "一只小纸船停在弯道前。谁能帮它过去？",
			paragraphs: [
				paragraph("12", 1, "雨停了。林溪把一只黄色的纸船放进花园边的小水沟。水推着纸船，慢慢向前漂。"),
				paragraph("12", 2, "到了拐弯的地方，纸船停住了。阿禾说：“用树枝推它吧！”林溪蹲下来，看到一堆树叶堵住了水沟。树叶前面有一大摊水，后面的水很浅。"),
				paragraph("12", 3, "林溪用小树枝拨开树叶。水又流起来了，托着纸船漂过了弯。阿禾笑着说：“原来是树叶挡住了水呀！”")
			],
			nodes: [
				node("launch", "雨后放船", 0, 7, "林溪放进水沟的是什么？", evidence(1), [paperBoat], "看看顺水漂着的小船是什么颜色、用什么做的。", "她放进去一只黄色的纸船。"),
				node("stuck", "纸船卡住", 7, 14, "什么把水沟堵住了？", evidence(2), [leaves], "原文里，林溪蹲下来看见了什么？", "一堆树叶堵住了水沟。"),
				node("turn", "纸船拐弯", 14, 21, "林溪做了什么，让纸船又漂起来？", evidence(3), [clearLeaves], "看一看她手里的小树枝拨开了什么。", "她用小树枝拨开了树叶。")
			],
			questions: [
				question("q1", "林溪把纸船放在哪里？", "find", evidence(1), [point$1("garden", "花园边的小水沟", /水沟/)], "从第一段找「放进」后面的地方。", "林溪把纸船放进花园边的小水沟。", "第一段写了纸船和它出发的地方。", [
					"教室里",
					"花园边的小水沟",
					"树枝上"
				], "b"),
				question("q2", "阿禾先想怎么帮纸船？", "find", evidence(2), [pushOption], "看看第二段阿禾说了什么。", "阿禾想用树枝推纸船。", "找到引号里的话，就能知道阿禾的办法。", [
					"捡起纸船",
					"换一只纸船",
					"用树枝推纸船"
				], "c"),
				question("q3", "纸船为什么停在拐弯的地方？", "cause", evidence(2), [leaves], "留意水沟里堆着什么。", "因为树叶堵住了水沟。", "树叶挡住了水，纸船就很难继续漂。", [
					"树叶堵住了水沟",
					"雨又下起来了",
					"阿禾把纸船拿走了"
				], "a"),
				question("q4", "树叶前后，哪里的水更浅？", "find", evidence(2), [waterAfter], "把第二段最后一句读一遍。", "树叶后面的水更浅。", "题目问「更浅」，要找到原文写水浅的位置。", [
					"树叶前面",
					"树叶后面",
					"前后一样"
				], "b"),
				question("q5", "林溪做了什么？纸船后来怎么样了？", "cause", evidence(3), [clearLeaves, boatTurns], "先说林溪的小树枝做了什么，再说纸船往哪儿漂。", "林溪用小树枝拨开树叶，纸船就漂过了弯。", "完整的答案有两件事：她拨开落叶，纸船漂过弯。"),
				question("q6", "下面哪件事最先发生？", "find", evidence(1, 2, 3), [point$1("first", "林溪放纸船", /放.{0,8}纸船/, /纸船.{0,8}放/)], "从第一段开始顺着读。", "林溪先把纸船放进水沟。", "林溪放船在第一段，发现堵塞和清理落叶发生在后面。", [
					"纸船漂过弯",
					"阿禾建议推船",
					"林溪把纸船放进水沟"
				], "c")
			],
			topics: elementaryTopics
		},
		{
			id: "paper-boat-34",
			version: 1,
			grades: [3, 4],
			title: storyTitle,
			subtitle: "跟着纸船过弯，从两处细节读出事情的原因。",
			video,
			openingQuestion: "一只纸船卡在弯道。林溪没去推船，它怎么又漂起来了？",
			paragraphs: [
				paragraph("34", 1, "午后的雨刚停，花园边的小水沟亮闪闪的。林溪把一只黄色的纸船放在水面上。水推着纸船向前漂，一直漂到了水沟的转弯处。"),
				paragraph("34", 2, "纸船忽然停住了。阿禾捡起一根树枝：“推一把，它就过去了！”林溪蹲下来，发现几片湿漉漉的落叶挤在弯道里。落叶前的水越积越高，落叶后却只剩一层浅水。"),
				paragraph("34", 3, "林溪接过树枝，轻轻拨开落叶。积着的水顺着水沟流下去，托着纸船拐过了弯。阿禾望着漂远的纸船说：“怪不得船不走，原来水先被堵住了。”")
			],
			nodes: [
				node("launch", "雨后放船", 0, 7, "纸船一开始靠什么往前漂？", evidence(1), [directCause], "读一读第一段末尾写纸船怎样向前漂的句子。", "水流推着纸船向前漂。"),
				node("stuck", "纸船卡住", 7, 14, "落叶两边的水有什么不同？", evidence(2), [waterBefore, waterAfter], "分别看看落叶前、落叶后的水。", "落叶前的水越积越高，落叶后却只有一层浅水。"),
				node("turn", "纸船拐弯", 14, 21, "林溪做了什么？纸船后来怎样了？", evidence(3), [clearLeaves, boatTurns], "把拨开落叶和纸船过弯用「于是」连起来。", "林溪拨开落叶，水重新流起来，于是纸船漂过了弯。")
			],
			questions: [
				question("q1", "纸船是从哪里开始漂的？", "evidence", evidence(1), [point$1("garden", "花园边的小水沟", /花园|水沟/)], "在第一段找写小水沟的位置。", "纸船从花园边的小水沟开始漂。", "第一段交代水沟的位置，也写了纸船的出发点。", [
					"花园边的小水沟",
					"操场边的水塘",
					"拐角后的小石洞",
					"屋檐下的水桶"
				], "a"),
				question("q2", "哪组细节最能说明弯道处的落叶堵住了水？", "evidence", evidence(2), [point$1("contrast", "落叶前积水，落叶后水浅", /落叶前.{0,12}(?:水|积).{0,12}落叶后/)], "比较落叶前后两处水的样子。", "落叶前的水越积越高，落叶后只剩一层浅水。", "前面蓄着水、后面水浅，这组反差支持水流受阻的判断。", [
					"雨停了，水沟亮闪闪",
					"纸船是黄色的，水向前流",
					"落叶前积水，落叶后水浅",
					"阿禾捡起树枝，林溪蹲下来"
				], "c", boatQuestionFigure),
				question("q3", "阿禾原本想解决眼前的什么问题？", "evidence", evidence(2), [pushOption], "结合「推一把，它就过去了」想一想。", "阿禾想推过停在弯道的纸船。", "阿禾先注意到了船停住，想到用树枝直接推动纸船。", [
					"把落叶收起来",
					"把纸船直接推过弯道",
					"让水沟里多一些水",
					"把树枝从水里捞出来"
				], "b"),
				question("q4", "哪一项把纸船重新漂起来的先后关系说清楚了？", "cause", evidence(3), [
					clearLeaves,
					waterFlows,
					boatTurns
				], "先找林溪的动作，再找水和船的变化。", "林溪拨开落叶，水恢复流动，纸船随水过弯。", "先清开堵住水沟的落叶，才有水流带动纸船。", [
					"纸船先过弯，林溪再拨开落叶",
					"阿禾先推走纸船，水才往下流",
					"水先把纸船推回去，落叶才堵住沟",
					"落叶拨开，水流恢复，纸船随水过弯"
				], "d"),
				question("q5", "林溪看到落叶前后的水分别是什么样的？", "evidence", evidence(2), [waterBefore, waterAfter], "可以用「落叶前……，落叶后……」完整回答。", "落叶前的水越积越高，落叶后只剩一层浅水。", "按落叶前后分开写，各写出一条原文里的水流线索。"),
				question("q6", "为什么林溪处理的是落叶，纸船却能漂过弯？", "cause", evidence(2, 3), [
					leaves,
					clearLeaves,
					waterFlows,
					boatTurns
				], "把「堵住了什么」「做了什么」「结果怎样」连成一句话。", "落叶堵住了水沟，她先拨开落叶，水重新流起来，纸船就随水漂过了弯。", "答到堵水、清除落叶和纸船随水过弯，因果链才完整。")
			],
			topics: middleTopics,
			extension: {
				title: "换个场景试一试",
				text: "菜园里，一根软水管绕着木桩。木桩一侧的水管鼓鼓的，另一侧软塌塌。小禾正想加大水龙头。",
				question: "按林溪的办法，小禾应该先检查什么？",
				points: [point$1("hose", "检查木桩附近水管有没有折住", /水管.{0,10}(?:折|压|堵|弯|卡|夹)/, /(?:折|压|堵|弯|卡|夹).{0,10}水管/, /(?:木桩|拐角|弯道).{0,10}(?:折|压|堵|弯|卡|夹)/)],
				hint: "草地上哪一处，两边的水管状态不一样？先去那里找原因。",
				model: "小禾应该先看看木桩附近的水管是不是折住了。"
			}
		},
		{
			id: "paper-boat-56",
			version: 1,
			grades: [5, 6],
			title: storyTitle,
			subtitle: "看懂一组反差，用证据把你的推断讲清楚。",
			video,
			openingQuestion: "林溪没动停住的纸船。她凭什么知道该从水沟下手？",
			paragraphs: [
				paragraph("56", 1, "阵雨过后，花园边的水沟里响着轻快的水声。林溪把折好的黄色纸船搁在水面上。小船晃了晃，顺水向前，到了弯道却一顿，船头来回摆着，怎么也过不去。"),
				paragraph("56", 2, "“推一把不就过去了？”阿禾捡起一根细树枝。林溪蹲在弯道旁，目光从船头移向几片横在沟里的落叶。落叶前的水越积越高，下游却浅得露出了几粒石子。她沿着水沟又看了一眼，才接过那根树枝。"),
				paragraph("56", 3, "枝尖挑开落叶，积水顺着露出的沟槽往下淌，重新响起细碎的水声。纸船随着水流绕过了弯道。阿禾跟着跑了两步，忽然笑了：“还是这条水沟先有了路，纸船才有路。”")
			],
			nodes: [
				node("launch", "雨后放船", 0, 7, "纸船到了弯道，有哪一个细节说明它过不去？", evidence(1), [point$1("halt", "船头来回摆，纸船停在弯道", /来回.{0,4}(?:摆|摇)/, /(?:船|弯道).{0,10}(?:停|卡|过不去|不过)/)], "找找写船头动作的词。", "船头来回摆着，怎么也过不去。"),
				node("stuck", "纸船卡住", 7, 14, "林溪看到了哪两处现象？这说明了什么？", evidence(2), [
					waterBefore,
					waterAfter,
					leaves
				], "先比较落叶两边的水位，再说为什么会有这样的反差。", "落叶前的水越积越高，下游却浅得露出石子，说明落叶堵住了水沟。"),
				node("turn", "纸船拐弯", 14, 21, "用事情的经过说说「水沟先有了路，纸船才有路」是什么意思。", evidence(2, 3), [
					clearLeaves,
					waterFlows,
					boatTurns
				], "先解释水沟恢复了什么，再说纸船的变化。", "拨开落叶后水重新流起来，纸船才能顺着水流过弯。")
			],
			questions: [
				question("q1", "第一段的「船头来回摆着」有什么作用？", "evidence", evidence(1), [point$1("halt", "写出纸船受阻的样子", /(?:纸船|船).{0,10}(?:受阻|卡住|停|不过|过不去)/, /受阻|卡住/)], "联系「怎么也过不去」理解纸船的动作。", "写出了纸船在弯道受阻的样子。", "作者用具体动作把抽象的「过不去」写得看得见。", [
					"解释林溪是怎么折船的",
					"写出纸船在弯道受阻的样子",
					"交代阿禾捡树枝的地方",
					"指出了堵住水沟的东西"
				], "b"),
				question("q2", "哪一项既有原文线索，也有符合线索的推断？", "evidence", evidence(2), [leaves], "先找哪些现象确实出现在文中，再看它们能支持什么判断。", "落叶前积水、下游很浅，说明水流被落叶挡住。", "两边水位的反差可以支持「落叶挡住水流」的推断。", [
					"纸船是黄色的，所以它容易受阻",
					"阿禾捡起细树枝，说明船底漏水",
					"花园里雨停了，所以弯道没有水",
					"落叶前积水、下游很浅，说明水流被落叶挡住"
				], "d", boatQuestionFigure),
				question("q3", "阿禾提议推船，林溪却拨开落叶。二人的着眼点有什么不同？", "cause", evidence(2, 3), [pushOption, clearLeaves], "把两个人各自想用树枝做什么说清楚。", "阿禾想直接推纸船，林溪想拨开落叶，让水流带着船走。", "两人都想到用树枝，阿禾对着船，林溪处理的是挡水的落叶。", [
					"阿禾想推船，林溪想清除挡水的落叶",
					"阿禾想清除落叶，林溪想推船",
					"阿禾想观察水位，林溪想换一只纸船",
					"阿禾想折船，林溪想拿走石子"
				], "a"),
				question("q4", "结尾的「纸船才有路」，在文中具体指什么？", "cause", evidence(3), [boatTurns], "读结尾前的句子，找纸船恢复漂动的条件。", "落叶被清开，水流恢复，纸船能顺水绕过弯道。", "「有路」具体指水沟通了以后，纸船可以随水流过弯。", [
					"林溪把水沟改成了一条直道",
					"阿禾把纸船移到了地面上",
					"水沟通了，纸船能随水绕过弯道",
					"纸船从石子上翻了过去"
				], "c"),
				question("q5", "指出两处水位细节，再写出林溪据此作出的推断。", "evidence", evidence(2), [
					waterBefore,
					waterAfter,
					leaves
				], "前面什么样？下游什么样？这两处为什么一高一低？", "落叶前积水越来越高，下游水浅得露出石子，因此林溪推断落叶堵住了水沟。", "答出两处观察和落叶挡水的判断，才能完整说明推断。"),
				question("q6", "故事告诉你，遇到卡住的事可以怎么做？结合林溪的一个具体行动回答。", "cause", evidence(2, 3), [
					lookFirst,
					actNext,
					clearLeaves
				], "可以用「先……再……。比如林溪……」的句式。", "先观察现象找原因，再针对原因解决问题。比如林溪看过水位反差，确认落叶挡水后才拨开落叶。", "先概括可迁移的做法，然后用拨开落叶这一行动说明它怎么用在文中。")
			],
			topics: advancedTopics,
			extension: {
				title: "用证据判断一个新问题",
				text: "两盆豆苗来自同一袋种子。窗边一盆枝叶翠绿，角落一盆的茎细长，朝窗户的方向弯。两盆浇的水差不多。",
				question: "哪一个条件值得优先检查？请说出一条支持判断的现象。",
				points: [point$1("light", "优先检查两盆豆苗受到的光照", /(?:光照|光线|阳光|采光|光|日照)/), point$1("bends", "角落的豆苗向着窗口弯", /(?:茎|苗).{0,8}(?:细|长|弯)/, /(?:朝|向|冲).{0,8}(?:窗|光).{0,6}(?:弯|长)/)],
				hint: "留意窗边和角落的差别，也想想角落的豆苗为什么朝一边弯。",
				model: "先检查光照，角落豆苗的茎朝窗户方向弯，说明两盆可能受到不同的光照。"
			}
		}
	];
	//#endregion
	//#region outputs/dadu-reading/catalog.mjs
	const numbers = [
		"一",
		"二",
		"三",
		"四",
		"五",
		"六"
	];
	const videoItem = {
		id: "video",
		name: "看视频",
		route: "watch",
		icon: "video"
	};
	const examItem = {
		id: "exam",
		name: "应试模拟",
		route: "practice",
		icon: "pen"
	};
	const classItem = {
		id: "ai",
		name: "AI 精讲",
		route: "class",
		icon: "spark"
	};
	const option = (id, text) => ({
		id,
		text
	});
	const point = (id, label, pattern) => ({
		id,
		label,
		patterns: [pattern]
	});
	function choice(id, prompt, options, correctOption, explanation, topicId = "details", figure) {
		const model = options.find(({ id }) => id === correctOption).text;
		return {
			id,
			prompt,
			topicId,
			options,
			correctOption,
			explanation,
			model,
			hint: "回原文看看事情发生的先后。",
			evidence: ["p1", "p2"],
			...figure ? { figure } : {},
			points: [point(id, model, new RegExp(model))]
		};
	}
	const letter = {
		id: "window-letter",
		version: 1,
		title: "窗台上的信",
		subtitle: "读懂一张纸条是怎么被送回来的。",
		paragraphs: [{
			id: "p1",
			text: "风从窗缝钻进来，把小禾写给同桌的纸条吹出了窗。她往楼下看，花坛里空空的，只看见一棵刚发芽的小树。"
		}, {
			id: "p2",
			text: "放学时，纸条又出现在窗台上，旁边还压着一颗石子。值日的小雨说，他在小树的枝杈里找到了纸条。小禾把石子挪开，看见纸条上多了一行字：“风很大，我替你把信压住啦。”"
		}],
		nodes: [],
		topics: [{
			id: "details",
			title: "按顺序找信息"
		}, {
			id: "cause",
			title: "读出人物做法的原因"
		}],
		questions: [
			choice("l1", "什么把纸条吹出了窗？", [
				option("a", "风"),
				option("b", "雨"),
				option("c", "小雨")
			], "a", "第一段写「风从窗缝钻进来」，说明纸条是被风吹走的。"),
			choice("l2", "小雨是在什么地方找到纸条的？", [
				option("a", "窗台上"),
				option("b", "小树的枝杈里"),
				option("c", "教室里")
			], "b", "从第二段小雨的话，可以找到纸条被发现的位置。"),
			choice("l3", "哪件事发生在放学时？", [
				option("a", "小禾刚写好纸条"),
				option("b", "风把纸条吹出窗"),
				option("c", "小禾发现纸条回到了窗台")
			], "c", "第二段开头用「放学时」交代了小禾再次看到纸条的时间。"),
			choice("l4", "小雨为什么在纸条上压一颗石子？", [
				option("a", "想送石子给同桌"),
				option("b", "免得纸条再被风吹走"),
				option("c", "让纸条更容易掉下楼")
			], "b", "纸条上的话交代风很大，所以小雨用石子压住它。", "cause", {
				src: "media/question-window-letter.webp",
				alt: "窗台上的纸条，上面压着一颗石子"
			}),
			{
				id: "l5",
				prompt: "小雨是怎么把纸条送回来的？请用自己的话说一说。",
				topicId: "details",
				evidence: ["p2"],
				points: [point("found", "在树枝上找到纸条", /树.{0,8}(找|纸)|找.{0,12}树/), point("placed", "放回窗台并用石子压住", /窗台.{0,12}石|石.{0,12}压|压.{0,8}纸条/)],
				explanation: "先交代他在小树上找到纸条，再说他把纸条放回窗台，用石子压好。",
				hint: "先说在哪儿找到，再说怎么让纸条留在窗台上。",
				model: "小雨在小树的枝杈里找到纸条，把它放回窗台，再用石子压住。"
			}
		]
	};
	function packageFor(grade) {
		const assigned = lessons.find(({ grades }) => grades.includes(grade)) ?? lessons[1];
		return {
			id: "grade-" + grade,
			name: numbers[grade - 1] + "年级上册",
			courses: [{
				id: assigned.id,
				lesson: assigned,
				title: assigned.title,
				image: "./media/paper-boat.webp",
				items: [
					videoItem,
					examItem,
					classItem
				]
			}, {
				id: letter.id,
				lesson: {
					...letter,
					grades: [grade]
				},
				title: letter.title,
				items: [examItem]
			}]
		};
	}
	//#endregion
	//#region outputs/dadu-reading/engine.mjs
	const phases = [
		"video",
		"narration",
		"replay",
		"reading-complete",
		"practice",
		"report",
		"review",
		"topics",
		"extension",
		"complete"
	];
	function newSession(lesson, day) {
		return {
			lessonId: lesson.id,
			version: lesson.version,
			day,
			phase: "video",
			videoTime: 0,
			paragraphIndex: 0,
			nodeIndex: 0,
			clipTime: null,
			clipReady: false,
			interaction: null,
			questionIndex: 0,
			answers: {},
			report: null,
			reviewIndex: 0,
			topicIndex: 0
		};
	}
	function gradeAnswer(item, value) {
		const answer = typeof value === "string" ? value : "";
		const normalized = answer.normalize("NFKC").replace(/\s+/gu, "");
		const points = item.points?.length ? item.points : [{
			id: "answer",
			label: "答对本题",
			patterns: []
		}];
		const matched = [];
		const missing = [];
		for (const { id, label, patterns } of points) ((item.options ? answer === item.correctOption : Boolean(normalized) && patterns.some((pattern) => normalized.search(pattern) !== -1)) ? matched : missing).push({
			id,
			label
		});
		return {
			answer,
			score: matched.length,
			max: points.length,
			matched,
			missing
		};
	}
	function validPosition(index, entries) {
		return Number.isInteger(index) && index >= 0 && index < entries.length;
	}
	function validAnswer(question, answer) {
		return typeof answer === "string" && answer.trim().length > 0 && (!question.options || question.options.some(({ id }) => id === answer));
	}
	function reportFrom(lesson, answers, day, submittedAt) {
		if (!lesson.questions.every((question) => validAnswer(question, answers[question.id]))) return null;
		const missingByTopic = /* @__PURE__ */ new Map();
		const results = lesson.questions.map((question) => {
			const grade = gradeAnswer(question, answers[question.id]);
			const { id, topicId } = question;
			missingByTopic.set(topicId, (missingByTopic.get(topicId) ?? 0) + grade.missing.length);
			const matched = Object.freeze(grade.matched.map(Object.freeze));
			const missing = Object.freeze(grade.missing.map(Object.freeze));
			return Object.freeze({
				id,
				topicId,
				...grade,
				matched,
				missing
			});
		});
		const score = results.reduce((total, result) => total + result.score, 0);
		const max = results.reduce((total, result) => total + result.max, 0);
		const focus = lesson.topics.map(({ id, title }) => Object.freeze({
			id,
			title,
			missingCount: missingByTopic.get(id) ?? 0
		})).filter(({ missingCount }) => score === max || missingCount > 0).sort((left, right) => right.missingCount - left.missingCount);
		return Object.freeze({
			id: `${lesson.id}:${lesson.version}:${day}`,
			submittedAt,
			results: Object.freeze(results),
			score,
			max,
			focus: Object.freeze(focus)
		});
	}
	function openReplayNode(session, lesson, nodeIndex) {
		const node = lesson.nodes[nodeIndex];
		if (!node) return {
			...session,
			phase: "reading-complete",
			interaction: null
		};
		return {
			...session,
			phase: "replay",
			nodeIndex,
			clipTime: node.start,
			clipReady: false,
			interaction: null
		};
	}
	function interactionItem(session, lesson) {
		switch (session.phase) {
			case "replay": return session.clipReady ? lesson.nodes[session.nodeIndex] : null;
			case "review": return lesson.questions[session.reviewIndex];
			case "topics": return lesson.topics[session.topicIndex];
			case "extension": return lesson.extension;
			default: return null;
		}
	}
	function completedInteraction(interaction) {
		return interaction?.status === "passed" || interaction?.status === "model";
	}
	function interactionResponse(session, lesson, action) {
		const item = interactionItem(session, lesson);
		if (!item || completedInteraction(session.interaction)) return session;
		const response = typeof action.value === "string" ? action.value.trim() : "";
		const value = action.type === "RESPOND" ? response : session.interaction?.value ?? "";
		if (action.type === "RESPOND" && !value) return session;
		const { score, max } = gradeAnswer({ points: item.points }, value);
		let status;
		let feedback;
		if (action.type === "RESPOND" && score === max) {
			status = "passed";
			feedback = "你把这个问题的要点说清楚了。";
		} else if (session.interaction?.status === "hint") {
			status = "model";
			feedback = item.model;
		} else {
			status = "hint";
			feedback = item.hint;
		}
		const generatedFeedback = typeof action.feedback === "string" ? action.feedback.trim() : "";
		return {
			...session,
			interaction: {
				status,
				value,
				feedback: generatedFeedback || feedback
			}
		};
	}
	function nextInteraction(session, lesson) {
		if (!interactionItem(session, lesson)) return session;
		const currentResult = session.phase === "review" ? session.report.results[session.reviewIndex] : null;
		if (!(currentResult && currentResult.score === currentResult.max && !session.interaction) && !completedInteraction(session.interaction)) return session;
		const next = {
			...session,
			interaction: null
		};
		switch (session.phase) {
			case "replay": return openReplayNode(next, lesson, next.nodeIndex + 1);
			case "review":
				if (next.reviewIndex + 1 < lesson.questions.length) return {
					...next,
					reviewIndex: next.reviewIndex + 1
				};
				if (lesson.topics.length) return {
					...next,
					phase: "topics"
				};
				return {
					...next,
					phase: lesson.extension ? "extension" : "complete"
				};
			case "topics":
				if (next.topicIndex + 1 < lesson.topics.length) return {
					...next,
					topicIndex: next.topicIndex + 1
				};
				return {
					...next,
					phase: lesson.extension ? "extension" : "complete"
				};
			case "extension": return {
				...next,
				phase: "complete"
			};
			default: return session;
		}
	}
	function transition(session, lesson, action) {
		switch (action.type) {
			case "VIDEO_POSITION":
				if (session.phase === "video" && Number.isFinite(action.time)) return {
					...session,
					videoTime: Math.max(0, action.time)
				};
				break;
			case "VIDEO_ENDED":
				if (session.phase === "video") return {
					...session,
					phase: "narration"
				};
				break;
			case "NARRATION_NEXT":
				if (session.phase !== "narration") break;
				if (session.paragraphIndex + 1 === lesson.paragraphs.length) return openReplayNode(session, lesson, 0);
				return {
					...session,
					paragraphIndex: session.paragraphIndex + 1
				};
			case "NARRATION_GO":
				if (session.phase === "narration" && validPosition(action.index, lesson.paragraphs) && action.index < session.paragraphIndex) return {
					...session,
					paragraphIndex: action.index
				};
				break;
			case "CLIP_POSITION": {
				if (session.phase !== "replay" || session.clipReady || !Number.isFinite(action.time)) break;
				const { start, end } = lesson.nodes[session.nodeIndex];
				return {
					...session,
					clipTime: Math.min(end, Math.max(start, action.time))
				};
			}
			case "CLIP_ENDED":
				if (session.phase === "replay" && !session.clipReady) return {
					...session,
					clipReady: true,
					clipTime: lesson.nodes[session.nodeIndex].end
				};
				break;
			case "START_PRACTICE":
				if (session.phase === "reading-complete") return {
					...session,
					phase: "practice"
				};
				break;
			case "ANSWER": {
				if (session.phase !== "practice" || typeof action.value !== "string") break;
				const question = lesson.questions[session.questionIndex];
				if (question.options && !question.options.some(({ id }) => id === action.value)) break;
				return {
					...session,
					answers: {
						...session.answers,
						[question.id]: action.value
					}
				};
			}
			case "QUESTION_GO":
				if (session.phase === "practice" && validPosition(action.index, lesson.questions)) return {
					...session,
					questionIndex: action.index
				};
				break;
			case "SUBMIT": {
				if (session.phase !== "practice") break;
				const submittedAt = typeof action.submittedAt === "string" && Number.isFinite(Date.parse(action.submittedAt)) ? action.submittedAt : (/* @__PURE__ */ new Date()).toISOString();
				const report = reportFrom(lesson, session.answers, session.day, submittedAt);
				if (report) return {
					...session,
					phase: "report",
					report
				};
				break;
			}
			case "START_REVIEW":
				if (session.phase === "report" && session.report) return {
					...session,
					phase: "review"
				};
				break;
			case "RESPOND":
			case "NEED_HINT": return interactionResponse(session, lesson, action);
			case "CONTINUE": return nextInteraction(session, lesson);
		}
		return session;
	}
	function savedPosition(index, entries) {
		return validPosition(index, entries) ? index : 0;
	}
	function savedInteraction(interaction) {
		if (interaction && [
			"hint",
			"model",
			"passed"
		].includes(interaction.status) && typeof interaction.value === "string" && typeof interaction.feedback === "string") {
			const { status, value, feedback } = interaction;
			return {
				status,
				value,
				feedback
			};
		}
		return null;
	}
	function restoreSession(saved, lesson, day) {
		const empty = newSession(lesson, day);
		if (!saved || saved.lessonId !== lesson.id || saved.version !== lesson.version || !phases.includes(saved.phase) || !/^\d{4}-\d\d-\d\d$/.test(saved.day) || saved.phase === "complete" && saved.day !== day) return empty;
		const state = {
			...empty,
			day: saved.day,
			phase: saved.phase,
			videoTime: Number.isFinite(saved.videoTime) ? Math.max(0, saved.videoTime) : 0,
			paragraphIndex: savedPosition(saved.paragraphIndex, lesson.paragraphs),
			nodeIndex: savedPosition(saved.nodeIndex, lesson.nodes),
			reviewIndex: savedPosition(saved.reviewIndex, lesson.questions),
			topicIndex: savedPosition(saved.topicIndex, lesson.topics),
			questionIndex: savedPosition(saved.questionIndex, lesson.questions)
		};
		if (state.phase === "replay") {
			const node = lesson.nodes[state.nodeIndex];
			if (!node) return empty;
			state.clipReady = saved.clipReady === true;
			state.clipTime = state.clipReady ? node.end : Math.min(node.end, Math.max(node.start, Number.isFinite(saved.clipTime) ? saved.clipTime : node.start));
		}
		if (phases.indexOf(state.phase) >= phases.indexOf("practice")) state.answers = Object.fromEntries(lesson.questions.flatMap((question) => {
			const answer = saved.answers?.[question.id];
			return validAnswer(question, answer) ? [[question.id, answer]] : [];
		}));
		if (phases.indexOf(state.phase) >= phases.indexOf("report")) {
			const submittedAt = saved.report?.submittedAt;
			const id = `${lesson.id}:${lesson.version}:${state.day}`;
			if (saved.report?.id === id && typeof submittedAt === "string" && Number.isFinite(Date.parse(submittedAt))) state.report = reportFrom(lesson, state.answers, state.day, submittedAt);
			if (!state.report) return {
				...state,
				phase: "practice",
				reviewIndex: 0,
				topicIndex: 0
			};
			if (state.phase === "extension" && !lesson.extension) state.phase = "complete";
			if (state.phase === "topics" && !lesson.topics.length) state.phase = lesson.extension ? "extension" : "complete";
		}
		state.interaction = interactionItem(state, lesson) ? savedInteraction(saved.interaction) : null;
		return state;
	}
	//#endregion
	//#region outputs/dadu-reading/ui.mjs
	const symbols = {
		book: "<path d=\"M12 6v14M3 5.5c3.7-1.4 6.6-.7 9 1.1 2.4-1.8 5.3-2.5 9-1.1V19c-3.7-1.3-6.6-.6-9 1.2-2.4-1.8-5.3-2.5-9-1.2z\"/>",
		arrow: "<path d=\"M4 12h15m-6-6 6 6-6 6\"/>",
		back: "<path d=\"M20 12H5m6-6-6 6 6 6\"/>",
		play: "<path d=\"m8 5 12 7-12 7z\" fill=\"currentColor\"/>",
		pause: "<path d=\"M9 5v14m6-14v14\" stroke-width=\"3\"/>",
		check: "<path d=\"m5 12 5 5 9-10\"/>",
		close: "<path d=\"m6 6 12 12M18 6 6 18\"/>",
		pen: "<path d=\"m4 16-1 5 5-1L20 8l-4-4zM14 6l4 4\"/>",
		spark: "<path d=\"M12 2c.7 5.4 3.6 8.3 9 9-5.4.7-8.3 3.6-9 9-.7-5.4-3.6-8.3-9-9 5.4-.7 8.3-3.6 9-9z\"/>",
		replay: "<path d=\"M3 11a9 9 0 1 1 1.5 6M3 5v6h6\"/>",
		sound: "<path d=\"M3 9v6h4l5 4V5L7 9zM16 8a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14\"/>",
		mute: "<path d=\"M3 9v6h4l5 4V5L7 9zM16 9l5 6m0-6-5 6\"/>",
		sun: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19\"/>",
		caret: "<path d=\"m6 9 6 6 6-6\"/>",
		chevron: "<path d=\"m9 6 6 6-6 6\"/>",
		mic: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M6 11v1a6 6 0 0 0 12 0v-1m-6 7v4m-3 0h6\"/>",
		chart: "<path d=\"M4 4v16h16M9 15v-3m5 3V7m5 8v-5\"/>",
		clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
		leaf: "<path d=\"M20 4C11 3 5 8 5 14c0 4 4 5 7 4 7-2 8-8 8-14zM4 21c3-5 6-8 12-12\"/>",
		bulb: "<path d=\"M9 18h6m-5 4h4m-5-7c0-2-3-3-3-7a6 6 0 1 1 12 0c0 4-3 5-3 7\"/>",
		grid: "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/>",
		link: "<path d=\"m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0\" transform=\"translate(1 0)\"/>",
		list: "<path d=\"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01\" stroke-width=\"2.5\"/>",
		video: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3z\" fill=\"currentColor\"/>",
		waveform: "<path d=\"M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4\"/>",
		lock: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
		eye: "<path d=\"M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/>"
	};
	const aliases = {
		volume: "sound",
		brightness: "sun",
		arrowRight: "arrow",
		arrowLeft: "back",
		x: "close",
		cards: "grid",
		refresh: "replay",
		expand: "chevron",
		edit: "pen",
		doc: "book"
	};
	const escapes = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	};
	function esc(value) {
		return String(value ?? "").replace(/[&<>"']/g, (key) => escapes[key]);
	}
	function icon(name, size = 20) {
		return "<svg width=\"" + size + "\" height=\"" + size + "\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + (symbols[name] ?? symbols[aliases[name]] ?? symbols.book) + "</svg>";
	}
	function header({ title, back = "courses", middle = "", right = "", theme = "light" }) {
		const label = {
			"courses": "返回课程目录",
			"home": "返回大厅",
			"practice": "返回作答",
			"report": "返回练习报告"
		}[back] ?? "返回";
		const link = back ? "<a class=\"header-back\" href=\"#/" + esc(back) + "\" aria-label=\"" + label + "\" title=\"" + label + "\">" + icon("back", 22) + "</a>" : "";
		return "<header class=\"app-header app-header-" + esc(theme) + "\"><div class=\"header-leading\">" + link + "<strong class=\"header-title\">" + esc(title) + "</strong></div><div class=\"header-middle\">" + middle + "</div><div class=\"header-right\">" + right + "</div></header>";
	}
	function teacherArt({ className = "", alt = "老师" } = {}) {
		return "<img class=\"teacher-art " + esc(className) + "\" src=\"./media/teacher.png\" alt=\"" + esc(alt) + "\" draggable=\"false\">";
	}
	//#endregion
	//#region outputs/dadu-reading/reading.mjs
	const stages = [
		["video", "看视频"],
		["follow", "跟读"],
		["paragraph", "逐段精讲"]
	];
	const segmenter = new Intl.Segmenter("zh-Hans", { granularity: "sentence" });
	const speedOptions = [
		.75,
		1,
		1.25,
		1.5,
		2
	];
	const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
	const pad = (value) => String(value).padStart(2, "0");
	const stagePosition = (tab) => stages.findIndex(([id]) => id === tab);
	function timestamp(time) {
		const seconds = Math.max(0, Math.floor(time || 0));
		return pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60);
	}
	function collectSentences(lesson) {
		return lesson.paragraphs.flatMap(({ text }) => Array.from(segmenter.segment(text), ({ segment }) => segment.trim()).filter(Boolean));
	}
	function stateOf(ctx) {
		const state = ctx.state.watch ??= {};
		for (const [key, value] of Object.entries({
			tab: "video",
			videoTime: 0,
			videoDone: false,
			speed: 1,
			brightness: .75,
			volume: .85,
			sentenceIndex: 0,
			followStep: "lead",
			followText: "",
			followDone: false,
			paragraphIndex: 0,
			paragraphDone: false,
			explanations: {}
		})) state[key] ??= value;
		state.followed ??= state.followDone ? collectSentences(ctx.lesson).map((_, index) => index) : [];
		state.paragraphsDone ??= state.paragraphDone ? paragraphNodes(ctx.lesson).map(({ id }) => id) : [];
		return state;
	}
	function button$1(label, action, type = "", symbol = "") {
		return "<button type=\"button\" class=\"btn rd-btn " + type + "\" data-rd=\"" + action + "\">" + (symbol ? icon(symbol, 19) : "") + "<span>" + label + "</span></button>";
	}
	function tabMenu(state) {
		const position = stagePosition(state.tab);
		const arrow = (step) => {
			const [id, title] = stages[position + step] ?? [];
			const label = (step < 0 ? "上一页" : "下一页") + (title ? "，" + title : "");
			return "<button class=\"rd-page-arrow\" type=\"button\" data-rd=\"stage-page\" data-tab=\"" + (id ?? state.tab) + "\" aria-label=\"" + label + "\" title=\"" + label + "\"" + (id ? "" : " disabled") + ">" + icon(step < 0 ? "back" : "arrow", 17) + "</button>";
		};
		return "<nav class=\"rd-tabs\" aria-label=\"阅读环节\">" + arrow(-1) + stages.map(([id, title]) => "<button type=\"button\" data-rd=\"tab\" data-tab=\"" + id + "\" aria-current=\"" + (state.tab === id ? "step" : "false") + "\">" + title + "</button>").join("") + arrow(1) + "</nav>";
	}
	function topBar(ctx, state, theme = "light") {
		return header({
			title: "课程目录",
			back: "courses",
			middle: esc(ctx.lesson.title),
			right: tabMenu(state),
			theme: theme || "light"
		});
	}
	function saveRender(ctx) {
		ctx.save();
		ctx.render();
	}
	function turnToStage(ctx, state, tab, { lead = false, focus = false } = {}) {
		const target = stagePosition(tab);
		const current = stagePosition(state.tab);
		if (target < 0 || target === current) return;
		ctx.turnPage(target > current ? 1 : -1, () => {
			ctx.stopSpeech();
			const movie = ctx.root.querySelector(".rd-movie");
			if (movie?.readyState) state.videoTime = movie.currentTime;
			const clip = ctx.root.querySelector(".rd-clip");
			if (clip?.readyState && !clip.paused) state.clipTime = clip.currentTime;
			state.tab = tab;
			saveRender(ctx);
			if (focus) ctx.root.querySelector(".rd-tabs [aria-current=\"step\"]")?.focus({ preventScroll: true });
			if (lead) ctx.root.querySelector("[data-rd=\"lead-sentence\"]")?.click();
		});
	}
	function movieMarkup(ctx, state) {
		const movieSource = ctx.lesson.video;
		if (!movieSource) return "<section class=\"rd-page rd-empty\">" + topBar(ctx, state, "") + "<div class=\"rd-empty-body\"><h2>本课原文</h2>" + ctx.lesson.paragraphs.map(({ text }) => "<p>" + esc(text) + "</p>").join("") + button$1("开始跟读", "follow-open", "primary", "arrow") + "</div></section>";
		const speed = state.speed || 1;
		const currentTime = state.videoTime || 0;
		const completed = state.videoDone && currentTime >= (state.videoDuration || 21) - .15;
		const captions = ctx.localFile && true ? "data:text/vtt;base64,V0VCVlRUCgowMDowMDowMC4zMDAgLS0+IDAwOjAwOjA1LjA5MArpm6jlgZzkuobvvIzmnpfmuqrmiorkuIDlj6rpu4ToibLnmoTnurjoiLnmlL7ov5voirHlm63ovrnnmoTlsI/msLTmsp/jgIIKCjAwOjAwOjA3LjMwMCAtLT4gMDA6MDA6MTIuNTcwCue6uOiIueWcqOW8r+mBk+WBnOS9j+S6huOAguiQveWPtuWJjemdouawtOWkmu+8jOWQjumdoueahOawtOWNtOW+iOa1heOAggoKMDA6MDA6MTQuMzAwIC0tPiAwMDowMDoyMC4yNzAK5p6X5rqq55So5qCR5p6d5ouo5byA6JC95Y+244CC5rC06YeN5paw5rWB5Yqo77yM5omY552A57q46Ii55ouQ6L+H5LqG5byv44CCCg==" : "media/paper-boat.vtt";
		return "<section class=\"rd-page rd-player\">" + topBar(ctx, state, "dark") + "<div class=\"rd-gesture\" tabindex=\"0\" aria-label=\"情景引入。左右滑动翻页，上下滑动左半屏调整亮度，右半屏调整音量\"><video class=\"rd-movie\" src=\"" + esc(movieSource) + "\" poster=\"media/paper-boat.webp\" preload=\"metadata\" playsinline><track kind=\"captions\" src=\"" + esc(captions) + "\" srclang=\"zh-Hans\" label=\"中文字幕\"></video></div><div class=\"rd-movie-center\"" + (completed ? " hidden" : "") + ">" + (currentTime > .3 ? "<p>上次看到 " + timestamp(currentTime) + "</p>" : "") + button$1(currentTime > .3 ? "继续播放" : "播放视频", "video-toggle", "primary", "play") + "</div><div class=\"rd-gesture-meter\" hidden><span class=\"rd-meter-icon\"></span><span class=\"rd-meter-track\"><i></i></span><b></b></div><div class=\"rd-movie-error\" role=\"status\" hidden></div><div class=\"rd-video-controls\"><button class=\"rd-control rd-play-toggle\" type=\"button\" data-rd=\"video-toggle\" aria-label=\"播放\">" + icon("play", 22) + "</button><output class=\"rd-video-time\">" + timestamp(currentTime) + " / " + timestamp(state.videoDuration || 21) + "</output><input class=\"rd-scrub\" type=\"range\" min=\"0\" max=\"" + (state.videoDuration || 21) + "\" step=\".1\" value=\"" + currentTime + "\" aria-label=\"播放进度\"><div class=\"rd-speed-device\"><select class=\"rd-speed\" aria-label=\"播放倍速\">" + speedOptions.map((value) => "<option value=\"" + value + "\"" + (value === speed ? " selected" : "") + ">" + (value === 1 ? "1.0" : value) + "×</option>").join("") + "</select></div><div class=\"rd-video-end\"" + (completed ? "" : " hidden") + "><span class=\"rd-video-watched\">" + icon("check", 18) + "已看完</span>" + button$1("重播", "video-replay", "rd-outline-dark", "replay") + "</div>" + button$1("开始跟读", "follow-open", "primary rd-follow-next") + "</div></section>";
	}
	function mountMovie(page, ctx, state, bind, cleanup) {
		const media = page.querySelector(".rd-movie");
		if (!media) return;
		const surface = page.querySelector(".rd-gesture");
		const center = page.querySelector(".rd-movie-center");
		const range = page.querySelector(".rd-scrub");
		const display = page.querySelector(".rd-video-time");
		const playBtn = page.querySelector(".rd-play-toggle");
		const end = page.querySelector(".rd-video-end");
		const speed = page.querySelector(".rd-speed");
		const error = page.querySelector(".rd-movie-error");
		const meter = page.querySelector(".rd-gesture-meter");
		let hideMeter;
		let gesture;
		let lastSaved = 0;
		let ignoreClick = 0;
		let loaded = media.readyState > 0;
		function notify(message) {
			error.textContent = message;
			error.hidden = !message;
		}
		const limit = () => Number.isFinite(media.duration) && media.duration > 0 ? media.duration : state.videoDuration || 21;
		function sync() {
			const time = loaded ? media.currentTime : state.videoTime;
			const duration = limit();
			const reachesEnd = state.videoDone && duration - time <= .14;
			center.hidden = !media.paused || reachesEnd;
			if (!center.hidden && time > .3) {
				const status = center.querySelector("p") ?? center.insertBefore(document.createElement("p"), center.firstChild);
				status.textContent = "上次看到 " + timestamp(time);
				center.querySelector("button span").textContent = "继续播放";
			}
			if (!center.hidden && time <= .3) {
				center.querySelector("p")?.remove();
				center.querySelector("button span").textContent = "播放视频";
			}
			end.hidden = !reachesEnd;
			speed.parentElement.hidden = reachesEnd;
			range.max = String(duration);
			range.value = String(time);
			range.style.setProperty("--rd-progress", 100 * time / duration + "%");
			range.setAttribute("aria-valuetext", timestamp(time) + "，总长 " + timestamp(duration));
			display.value = timestamp(time) + " / " + timestamp(duration);
			playBtn.setAttribute("aria-label", media.paused ? "播放" : "暂停");
			playBtn.innerHTML = icon(media.paused ? "play" : "pause", 22);
			page.classList.toggle("rd-is-playing", !media.paused);
			page.classList.toggle("rd-ended", reachesEnd);
		}
		function remember(force = false) {
			if (!loaded) return;
			state.videoTime = media.currentTime;
			state.videoDuration = limit();
			if (force || performance.now() - lastSaved >= 850) {
				ctx.save();
				lastSaved = performance.now();
			}
		}
		function applyBrightness() {
			media.style.filter = "brightness(" + (.4 + .8 * state.brightness) + ")";
		}
		function load() {
			loaded = true;
			media.currentTime = clamp(state.videoTime || 0, 0, limit());
			media.volume = clamp(state.volume ?? .85, 0, 1);
			media.playbackRate = speedOptions.includes(state.speed) ? state.speed : 1;
			sync();
		}
		function toggle(restart = false) {
			if (!media.paused && !restart) {
				media.pause();
				return;
			}
			if (restart || media.ended || media.currentTime >= limit() - .14) media.currentTime = 0;
			notify("");
			media.play().catch(() => notify("请点击播放，或稍后再试。"));
		}
		function showLevel(kind, level) {
			clearTimeout(hideMeter);
			meter.dataset.side = kind === "brightness" ? "left" : "right";
			meter.querySelector("b").textContent = kind === "brightness" ? "亮度" : "音量";
			meter.querySelector("i").style.height = Math.round(level * 100) + "%";
			meter.querySelector(".rd-meter-icon").innerHTML = icon(kind === "brightness" ? "sun" : "sound", 24);
			meter.hidden = false;
			hideMeter = setTimeout(() => {
				meter.hidden = true;
			}, 850);
		}
		function setLevel(kind, value) {
			const next = clamp(value, 0, 1);
			if (kind === "brightness") {
				state.brightness = next;
				applyBrightness();
			} else {
				media.volume = next;
				state.volume = media.volume;
				if (Math.abs(media.volume - next) > .05) notify("此浏览器请使用设备音量键。");
			}
			showLevel(kind, state[kind]);
		}
		applyBrightness();
		page.querySelectorAll("[data-rd=\"video-toggle\"]").forEach((control) => control.addEventListener("click", () => toggle()));
		page.querySelector("[data-rd=\"video-replay\"]").addEventListener("click", () => toggle(true));
		bind(media, "loadedmetadata", load);
		if (loaded) load();
		for (const event of [
			"play",
			"pause",
			"seeked",
			"timeupdate"
		]) bind(media, event, () => {
			remember(event !== "timeupdate");
			sync();
		});
		bind(media, "ended", () => {
			state.videoDone = true;
			remember(true);
			sync();
		});
		bind(media, "error", () => notify("视频暂时无法播放，可以先跟读。"));
		bind(range, "input", () => {
			if (loaded) media.currentTime = Math.min(Number(range.value), limit() - (state.videoDone ? 0 : .01));
			sync();
		});
		bind(range, "change", () => remember(true));
		bind(speed, "change", () => {
			media.playbackRate = state.speed = Number(speed.value);
			ctx.save();
		});
		bind(surface, "pointerdown", (event) => {
			if (event.button !== 0 || !event.isPrimary) return;
			const rect = surface.getBoundingClientRect();
			const kind = event.clientX - rect.x < rect.width / 2 ? "brightness" : "volume";
			gesture = {
				pointer: event.pointerId,
				kind,
				y: event.clientY,
				x: event.clientX,
				initial: state[kind]
			};
		});
		bind(surface, "pointermove", (event) => {
			if (event.pointerId !== gesture?.pointer) return;
			const dy = gesture.y - event.clientY;
			const dx = Math.abs(gesture.x - event.clientX);
			if (!gesture.axis && Math.max(Math.abs(dy), dx) >= 10) {
				if (Math.abs(dy) > dx * 1.25) gesture.axis = "vertical";
				else if (dx > Math.abs(dy) * 1.25) gesture.axis = "horizontal";
			}
			if (gesture.axis === "vertical") setLevel(gesture.kind, gesture.initial + dy / Math.max(90, surface.clientHeight * .8));
		});
		function release(event) {
			if (event.pointerId !== gesture?.pointer) return;
			if (gesture.axis) ignoreClick = performance.now() + 300;
			if (gesture.axis === "vertical") ctx.save();
			gesture = null;
		}
		bind(window, "pointerup", release);
		bind(window, "pointercancel", release);
		bind(surface, "click", () => {
			if (performance.now() > ignoreClick) toggle();
		});
		bind(surface, "keydown", (event) => {
			if (event.key === " ") {
				event.preventDefault();
				toggle();
			} else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
				event.preventDefault();
				const kind = event.shiftKey ? "brightness" : "volume";
				setLevel(kind, state[kind] + (event.key === "ArrowUp" ? .08 : -.08));
				ctx.save();
			}
		});
		cleanup.push(() => {
			clearTimeout(hideMeter);
			media.pause();
		});
	}
	function normalizeSpeech(text) {
		return Array.from(text.normalize("NFKC").trim()).filter((char) => /[\p{L}\p{N}]/u.test(char));
	}
	function compareRead(expected, answer) {
		const target = normalizeSpeech(expected);
		const actual = normalizeSpeech(answer);
		if (!actual.length) return "这句跟读完成了。想再听一遍，可以点重读这句。";
		const grid = Array.from({ length: target.length + 1 }, () => new Uint16Array(actual.length + 1));
		for (let i = target.length - 1; i >= 0; i--) for (let j = actual.length - 1; j >= 0; j--) grid[i][j] = target[i] === actual[j] ? grid[i + 1][j + 1] + 1 : Math.max(grid[i + 1][j], grid[i][j + 1]);
		const length = grid[0][0];
		if (length === target.length) return "这句话已经读完整了。读到标点时，可以稍停一下。";
		if (length < target.length * .55) return "这一句还没有听完整。可以先再听一遍，跟着慢慢读。";
		let i = 0;
		let j = 0;
		let missed = "";
		let longest = "";
		while (i < target.length) if (target[i] === actual[j]) {
			if (missed.length > longest.length) longest = missed;
			missed = "";
			i++;
			j++;
		} else if (j < actual.length && grid[i][j + 1] > grid[i + 1][j]) j++;
		else missed += target[i++];
		if (missed.length > longest.length) longest = missed;
		return "这一句跟得不错。再把「" + longest.slice(0, 8) + "」也读出来。";
	}
	function wave() {
		return "<span class=\"rd-wave\" aria-hidden=\"true\">" + Array.from({ length: 21 }, (_, index) => {
			return "<i style=\"--wave:" + [
				4,
				7,
				11,
				16,
				13,
				8,
				13,
				19,
				27,
				18,
				33,
				21,
				26,
				12,
				17,
				21,
				9,
				14,
				6,
				10,
				5
			][index] + "px;--delay:" + index * 48 + "ms\"></i>";
		}).join("") + "</span>";
	}
	function followMarkup(ctx, state, sentences) {
		if (!sentences.length) return "<section class=\"rd-page rd-empty\">" + topBar(ctx, state, "") + "<div class=\"rd-empty-body\"><h2>本课没有配置跟读正文</h2>" + button$1("返回课程", "return-course", "primary") + "</div></section>";
		const index = clamp(state.sentenceIndex || 0, 0, sentences.length - 1);
		const step = state.followStep || "lead";
		const status = [
			"听一句",
			"跟一句",
			"一句反馈"
		].map((title, i) => "<span" + ([
			"lead",
			"repeat",
			"feedback"
		][i] === step ? " class=\"rd-step-active\"" : "") + ">" + title + "</span>").join("");
		const list = "<ol class=\"rd-sentences\">" + sentences.map((text, i) => "<li><button type=\"button\" data-rd=\"sentence\" data-index=\"" + i + "\"" + (i === index ? " aria-current=\"true\"" : "") + "><span class=\"rd-read-check\">" + (state.followed.includes(i) ? icon("check", 15) : "") + "</span><span>" + esc(text) + "</span></button></li>").join("") + "</ol>";
		let interaction;
		if (step === "repeat") interaction = "<h2>轮到你跟读</h2><div class=\"rd-voice-status\" role=\"status\"><span class=\"rd-speaker\">" + icon("mic", 24) + "</span>" + wave() + "<span data-rd-voice-label>试着把这一句完整读出来</span></div><div class=\"rd-follow-input\" hidden><label for=\"rd-follow-typed\">跟读文字</label><textarea id=\"rd-follow-typed\" maxlength=\"180\" rows=\"2\" placeholder=\"写下你读出的这一句\">" + esc(state.followText) + "</textarea></div><div class=\"rd-follow-actions\">" + button$1("再听一遍", "read-again", "", "replay") + button$1("开始跟读", "record-follow", "primary", "mic") + button$1("读完了", "finish-follow", "primary") + "<button type=\"button\" class=\"rd-text-link\" data-rd=\"type-follow\">用文字输入</button></div>";
		else if (step === "feedback") interaction = "<h2>这一句读得怎么样</h2><div class=\"rd-feedback\" role=\"status\">" + esc(state.followFeedback) + "</div><div class=\"rd-follow-actions\">" + button$1("重读这句", "read-again") + button$1(index === sentences.length - 1 ? state.followDone ? "进入逐段精讲" : "继续未读句子" : "下一句", "next-sentence", "primary", "arrow") + "</div>";
		else interaction = "<h2>AI 领读</h2><div class=\"rd-lead-voice\"><span class=\"rd-speaker\">" + icon("sound", 24) + "</span>" + wave() + "</div><div class=\"rd-follow-actions rd-lead-actions\">" + button$1("听这一句", "lead-sentence", "primary", "sound") + "</div>";
		return "<section class=\"rd-page rd-paper\">" + topBar(ctx, state, "") + "<div class=\"rd-follow-layout\"><section class=\"rd-reading-article\" aria-label=\"课文原文\">" + list + "</section><section class=\"rd-follow-panel\" aria-label=\"逐句跟读练习\"><header class=\"rd-follow-head\"><p>第 " + (index + 1) + " 句 / 共 " + sentences.length + " 句</p><div class=\"rd-steps\">" + status + "</div></header><div class=\"rd-follow-stage\">" + interaction + "</div></section></div></section>";
	}
	function mountFollow(page, ctx, state, sentences, bind, cleanup) {
		if (!sentences.length) return;
		const index = clamp(state.sentenceIndex || 0, 0, sentences.length - 1);
		const text = sentences[index];
		let handoffTimer;
		const voice = page.querySelector("[data-rd-voice-label]");
		const field = page.querySelector(".rd-follow-input");
		const input = page.querySelector("#rd-follow-typed");
		const voiceButton = page.querySelector("[data-rd=\"record-follow\"]");
		let recognizer;
		let awaitingSpeech = false;
		const storage = (value) => {
			state.followText = value;
			ctx.save();
		};
		function finish() {
			if (!page.isConnected) return;
			cleanupVoice();
			state.followFeedback = compareRead(text, state.followText || "");
			state.followStep = "feedback";
			if (!state.followed.includes(index)) state.followed.push(index);
			state.followDone = state.followed.length === sentences.length;
			saveRender(ctx);
			ctx.say(state.followFeedback);
		}
		function cleanupVoice() {
			clearTimeout(handoffTimer);
			const handle = recognizer;
			recognizer = null;
			handle?.abort();
		}
		function record() {
			if (recognizer) {
				awaitingSpeech = true;
				recognizer.stop();
				handoffTimer = setTimeout(finish, 850);
				return;
			}
			const detected = ctx.listen({
				onResult(value) {
					if (page.isConnected && typeof value === "string") {
						storage(value);
						if (input) input.value = value;
					}
				},
				onError() {
					if (!page.isConnected) return;
					page.classList.remove("rd-is-recording");
					voice.textContent = "麦克风暂时不可用，可以继续跟读或用文字输入。";
					voiceButton.hidden = false;
					recognizer = null;
				},
				onEnd() {
					if (!page.isConnected) return;
					page.classList.remove("rd-is-recording");
					recognizer = null;
					if (awaitingSpeech) finish();
					else {
						voice.textContent = state.followText ? "听到了。读完可以查看反馈。" : "准备好可以继续跟读";
						voiceButton.hidden = false;
					}
				}
			});
			recognizer = detected || null;
			voice.textContent = detected ? "正在听…" : "可以直接跟读，或用文字输入。";
			if (detected) {
				voiceButton.hidden = true;
				page.classList.add("rd-is-recording");
			}
		}
		cleanup.push(cleanupVoice);
		const lead = page.querySelector("[data-rd=\"lead-sentence\"]");
		if (lead) {
			const source = "media/follow-" + ctx.lesson.id + "-" + (index + 1) + ".mp3";
			const audio = new Audio(source);
			let talking = false;
			let speechRequest = 0;
			function leadDone() {
				if (!page.isConnected) return;
				talking = false;
				state.followStep = "repeat";
				saveRender(ctx);
			}
			async function playLead() {
				if (talking) {
					audio.pause();
					ctx.stopSpeech();
					speechRequest++;
					talking = false;
					lead.innerHTML = icon("sound", 19) + "<span>继续领读</span>";
					page.classList.remove("rd-is-leading");
					return;
				}
				talking = true;
				lead.innerHTML = icon("pause", 19) + "<span>暂停领读</span>";
				page.classList.add("rd-is-leading");
				const request = ++speechRequest;
				try {
					await audio.play();
				} catch {
					if (!page.isConnected || request !== speechRequest) return;
					const couldRead = await ctx.say(text);
					if (!page.isConnected || request !== speechRequest) return;
					if (couldRead) leadDone();
					else {
						talking = false;
						page.classList.remove("rd-is-leading");
						lead.innerHTML = "<span>跟读这一句</span>" + icon("arrow", 19);
						lead.removeEventListener("click", playLead);
						lead.addEventListener("click", leadDone, { once: true });
					}
				}
			}
			bind(lead, "click", playLead);
			bind(audio, "ended", leadDone);
			cleanup.push(() => {
				speechRequest++;
				audio.pause();
			});
		}
		page.querySelector("[data-rd=\"read-again\"]")?.addEventListener("click", () => {
			ctx.stopSpeech();
			state.followStep = "lead";
			state.followText = "";
			saveRender(ctx);
			ctx.root.querySelector("[data-rd=\"lead-sentence\"]")?.click();
		});
		voiceButton?.addEventListener("click", record);
		page.querySelector("[data-rd=\"type-follow\"]")?.addEventListener("click", () => {
			field.hidden = false;
			input.focus();
		});
		input?.addEventListener("input", () => storage(input.value));
		page.querySelector("[data-rd=\"finish-follow\"]")?.addEventListener("click", () => {
			if (recognizer) record();
			else finish();
		});
		page.querySelector("[data-rd=\"next-sentence\"]")?.addEventListener("click", () => {
			if (index === sentences.length - 1 && state.followDone) {
				state.followStep = "lead";
				state.followText = "";
				turnToStage(ctx, state, "paragraph");
				return;
			}
			const next = index === sentences.length - 1 ? sentences.findIndex((_, i) => !state.followed.includes(i)) : index + 1;
			ctx.turnPage(Math.sign(next - index), () => {
				ctx.stopSpeech();
				state.sentenceIndex = next;
				state.followStep = "lead";
				state.followText = "";
				saveRender(ctx);
				ctx.root.querySelector("[data-rd=\"lead-sentence\"]")?.click();
			});
		});
		for (const item of page.querySelectorAll("[data-rd=\"sentence\"]")) item.addEventListener("click", () => {
			const next = Number(item.dataset.index);
			if (next === index) return;
			ctx.turnPage(Math.sign(next - index), () => {
				ctx.stopSpeech();
				state.sentenceIndex = next;
				state.followStep = "lead";
				state.followText = "";
				saveRender(ctx);
			});
		});
		const current = page.querySelector(".rd-sentences [aria-current]");
		const article = page.querySelector(".rd-reading-article");
		if (current && article) article.scrollTop = Math.max(0, current.offsetTop - article.offsetTop - article.clientHeight * .35);
	}
	function paragraphNodes(lesson) {
		return lesson.nodes?.length ? lesson.nodes : lesson.paragraphs.map((paragraph, index) => ({
			id: paragraph.id,
			label: "第 " + (index + 1) + " 段",
			evidence: [paragraph.id],
			question: "这一段讲了什么？",
			hint: "看看这一段先说了谁、又发生了什么。",
			model: paragraph.text,
			points: []
		}));
	}
	function paragraphMarkup(ctx, state, nodes) {
		if (!nodes.length) return "<section class=\"rd-page rd-empty\">" + topBar(ctx, state, "") + "<div class=\"rd-empty-body\"><h2>本课没有配置逐段精讲</h2>" + button$1("返回课程", "return-course", "primary") + "</div></section>";
		const index = clamp(state.paragraphIndex || 0, 0, nodes.length - 1);
		const node = nodes[index];
		const item = state.explanations[node.id] ?? {};
		const hasClip = Boolean(ctx.lesson.video && Number.isFinite(node.start) && Number.isFinite(node.end));
		const previouslyCompleted = state.paragraphsDone.includes(node.id) && !state.explanations[node.id];
		const ready = Boolean(item.ready) || previouslyCompleted || !hasClip;
		const picture = hasClip ? "<video class=\"rd-clip\" src=\"" + esc(ctx.lesson.video) + "\" poster=\"media/paper-boat-" + (index + 1) + ".webp\" preload=\"metadata\" playsinline></video>" : "<article class=\"rd-paragraph-text\">" + ctx.lesson.paragraphs.filter((entry) => node.evidence.includes(entry.id)).map((entry) => "<p>" + esc(entry.text) + "</p>").join("") + "</article>";
		const finished = Boolean(item.accepted) || previouslyCompleted;
		const completed = state.paragraphDone;
		const nextLabel = index === nodes.length - 1 ? completed ? "返回课程" : "继续未读段落" : "下一段";
		const coach = item.feedback || (previouslyCompleted ? node.model : (node.readingCue ?? "") + node.question);
		return "<section class=\"rd-page rd-player rd-paragraph" + (ready ? " rd-has-coach" : "") + (hasClip ? "" : " rd-text-stage") + "\">" + topBar(ctx, state, hasClip ? "dark" : "") + "<div class=\"rd-segment-art\">" + picture + "</div><div class=\"rd-paragraph-count\">第 " + (index + 1) + " 段 / 共 " + nodes.length + " 段</div><div class=\"rd-clip-center\"" + (ready ? " hidden" : "") + ">" + button$1("播放片段", "clip-play", "primary", "play") + "</div><div class=\"rd-paragraph-mark\"" + (ready && node.id === "stuck" ? "" : " hidden") + "><span>落叶前</span><i></i></div><div class=\"rd-corner-teacher\"" + (ready ? "" : " hidden") + ">" + teacherArt() + "</div><div class=\"rd-answer-dock\" hidden><form class=\"rd-answer-form\"><label for=\"rd-paragraph-answer\">说说你的发现</label><textarea rows=\"2\" id=\"rd-paragraph-answer\" maxlength=\"250\" placeholder=\"写下你的想法\">" + esc(item.draft || "") + "</textarea><div class=\"rd-answer-actions\">" + button$1("语音输入", "paragraph-mic", "", "mic") + "<button type=\"submit\" class=\"btn primary rd-btn\">提交回答</button></div><p role=\"status\" class=\"rd-answer-status\"></p></form></div><div class=\"rd-clip-footer\"><div class=\"rd-clip-transport\"><button class=\"rd-control\" type=\"button\" data-rd=\"previous-paragraph\" aria-label=\"上一段\"" + (index === 0 ? " disabled" : "") + ">" + icon("back", 18) + "</button>" + (hasClip ? "<button data-rd=\"clip-play\" class=\"rd-control rd-clip-toggle\" type=\"button\" aria-label=\"" + (ready ? "重看片段" : "播放片段") + "\">" + icon(ready ? "replay" : "play", 21) + "</button><output class=\"rd-clip-time\">" + timestamp(state.clipTime || node.start) + " / " + timestamp(ctx.lesson.nodes.at(-1)?.end || 21) + "</output>" : "") + "</div>" + (ready ? "<p class=\"rd-coach-line\" role=\"status\">" + esc(coach) + "</p><div class=\"rd-clip-actions\">" + (finished ? button$1(nextLabel, "next-paragraph", "primary", "arrow") : button$1("听示范", "paragraph-demo", "rd-outline-dark") + button$1(item.feedback ? "再说一句" : "说一说", "paragraph-answer", "primary", "mic")) + "</div>" : "") + "</div></section>";
	}
	function mountParagraph(page, ctx, state, nodes, bind, cleanup) {
		if (!nodes.length) return;
		const index = clamp(state.paragraphIndex || 0, 0, nodes.length - 1);
		const node = nodes[index];
		const item = state.explanations[node.id] ?? (state.explanations[node.id] = state.paragraphsDone.includes(node.id) ? {
			ready: true,
			accepted: true,
			feedback: node.model
		} : {});
		const clip = page.querySelector(".rd-clip");
		const center = page.querySelector(".rd-clip-center");
		const dock = page.querySelector(".rd-answer-dock");
		const form = page.querySelector(".rd-answer-form");
		const field = page.querySelector("#rd-paragraph-answer");
		const mic = page.querySelector("[data-rd=\"paragraph-mic\"]");
		const status = page.querySelector(".rd-answer-status");
		let recognizer;
		let requestedCoach = false;
		function settleFeedback(feedback, accepted) {
			item.ready = true;
			item.feedback = feedback;
			item.accepted = accepted;
			if (accepted && !state.paragraphsDone.includes(node.id)) {
				state.paragraphsDone.push(node.id);
				state.paragraphDone = state.paragraphsDone.length === nodes.length;
			}
			saveRender(ctx);
			if (page.isConnected) return;
			ctx.say(feedback);
		}
		function finishedClip() {
			if (!page.isConnected || item.ready && !clip?.paused) return;
			clip?.pause();
			if (clip && Math.abs(clip.currentTime - (node.end - .05)) > .045) clip.currentTime = node.end - .05;
			state.clipTime = node.end;
			if (!item.ready || requestedCoach) {
				item.ready = true;
				const wasRequested = requestedCoach;
				requestedCoach = false;
				saveRender(ctx);
				if (wasRequested && !item.feedback && !item.accepted) ctx.say((node.readingCue ?? "") + node.question);
			}
		}
		if (clip) {
			function position() {
				const resume = item.ready ? node.end - .06 : state.clipTime ?? node.start;
				clip.currentTime = clamp(resume, node.start, node.end - .05);
			}
			bind(clip, "loadedmetadata", position);
			if (clip.readyState > 0) position();
			bind(clip, "play", () => {
				center.hidden = true;
				page.querySelector(".rd-clip-toggle").innerHTML = icon("pause", 21);
			});
			bind(clip, "pause", () => {
				if (!item.ready) center.hidden = false;
				page.querySelector(".rd-clip-toggle").innerHTML = icon(item.ready ? "replay" : "play", 21);
				ctx.save();
			});
			let lastSaved = 0;
			bind(clip, "timeupdate", () => {
				if (!clip.isConnected) return;
				page.querySelector(".rd-clip-time").value = timestamp(clip.currentTime) + " / " + timestamp(clip.duration || 21);
				if (clip.currentTime >= node.end && !clip.seeking) finishedClip();
				else if (!clip.paused) {
					state.clipTime = clip.currentTime;
					if (performance.now() - lastSaved > 700) {
						ctx.save();
						lastSaved = performance.now();
					}
				}
			});
			bind(clip, "ended", finishedClip);
			bind(clip, "error", () => {
				if (!item.ready) {
					item.ready = true;
					saveRender(ctx);
				}
			});
			for (const button of page.querySelectorAll("[data-rd=\"clip-play\"]")) button.addEventListener("click", () => {
				if (!clip.paused) {
					clip.pause();
					return;
				}
				if (clip.currentTime >= node.end - .15 || clip.currentTime < node.start) clip.currentTime = node.start;
				if (item.ready) {
					item.ready = false;
					page.querySelector(".rd-corner-teacher").hidden = true;
					page.querySelector(".rd-paragraph-mark").hidden = true;
					page.querySelector(".rd-coach-line")?.setAttribute("hidden", "");
					page.querySelector(".rd-clip-actions")?.setAttribute("hidden", "");
					dock.hidden = true;
				}
				requestedCoach = true;
				clip.play().catch(finishedClip);
			});
			cleanup.push(() => clip.pause());
		}
		function goToParagraph(next) {
			if (!nodes[next] || next === index) return;
			ctx.turnPage(Math.sign(next - index), () => {
				ctx.stopSpeech();
				state.paragraphIndex = next;
				state.clipTime = nodes[next].start;
				saveRender(ctx);
			});
		}
		page.querySelector("[data-rd=\"previous-paragraph\"]")?.addEventListener("click", () => {
			if (index > 0) goToParagraph(index - 1);
		});
		page.querySelector("[data-rd=\"next-paragraph\"]")?.addEventListener("click", () => {
			if (index < nodes.length - 1) goToParagraph(index + 1);
			else if (!state.paragraphDone) goToParagraph(nodes.findIndex((entry) => !state.paragraphsDone.includes(entry.id)));
			else ctx.go("courses");
		});
		page.querySelector("[data-rd=\"paragraph-answer\"]")?.addEventListener("click", () => {
			dock.hidden = !dock.hidden;
			if (!dock.hidden) field.focus();
		});
		page.querySelector("[data-rd=\"paragraph-demo\"]")?.addEventListener("click", () => {
			settleFeedback(node.model, true);
		});
		bind(field, "input", () => {
			item.draft = field.value;
			ctx.save();
		});
		bind(mic, "click", () => {
			if (recognizer) {
				recognizer.stop();
				return;
			}
			recognizer = ctx.listen({
				onResult(value) {
					if (!page.isConnected || typeof value !== "string") return;
					field.value = item.draft = value;
					ctx.save();
				},
				onError() {
					status.textContent = "暂时听不到语音，可以直接写下想法。";
				},
				onEnd() {
					recognizer = null;
					if (page.isConnected) mic.querySelector("span").textContent = "语音输入";
				}
			});
			status.textContent = recognizer ? "正在听…" : "暂时听不到语音，可以直接写下想法。";
			if (recognizer) mic.querySelector("span").textContent = "停止录音";
		});
		cleanup.push(() => recognizer?.abort());
		bind(form, "submit", (event) => {
			event.preventDefault();
			const value = field.value.trim();
			if (!value) {
				status.textContent = "先说一句或写一句你的想法吧。";
				field.focus();
				return;
			}
			const assessment = gradeAnswer(node, value);
			item.draft = value;
			item.attempts = (item.attempts || 0) + 1;
			if (!node.points?.length || assessment.score >= assessment.max) settleFeedback("你把这段的重点说出来了。" + (node.model ? " " + node.model : ""), true);
			else settleFeedback(item.attempts > 1 ? "我们一起说一遍：" + node.model : node.hint, item.attempts > 1);
		});
	}
	function renderReading(ctx) {
		const state = stateOf(ctx);
		if (stagePosition(state.tab) < 0) state.tab = "video";
		const sentences = state.tab === "follow" ? collectSentences(ctx.lesson) : [];
		const nodes = state.tab === "paragraph" ? paragraphNodes(ctx.lesson) : [];
		ctx.root.innerHTML = state.tab === "follow" ? followMarkup(ctx, state, sentences) : state.tab === "paragraph" ? paragraphMarkup(ctx, state, nodes) : movieMarkup(ctx, state);
		const page = ctx.root.querySelector(".rd-page");
		const controller = new AbortController();
		const cleanup = [];
		const bind = (target, event, handler) => target.addEventListener(event, handler, { signal: controller.signal });
		const lifetime = new MutationObserver(() => {
			if (page.isConnected) return;
			lifetime.disconnect();
			controller.abort();
			cleanup.forEach((operation) => operation());
		});
		lifetime.observe(ctx.root, { childList: true });
		bind(window, "pagehide", () => {
			ctx.save();
			cleanup.forEach((operation) => operation());
		});
		for (const trigger of page.querySelectorAll("[data-rd=\"tab\"],[data-rd=\"stage-page\"],[data-rd=\"follow-open\"]")) bind(trigger, "click", () => {
			const tab = trigger.dataset.tab || "follow";
			turnToStage(ctx, state, tab, {
				lead: trigger.dataset.rd === "follow-open",
				focus: trigger === document.activeElement
			});
		});
		const position = stagePosition(state.tab);
		const move = (step) => () => turnToStage(ctx, state, stages[position + step][0]);
		ctx.bindPages(page, {
			previous: position > 0 ? move(-1) : void 0,
			next: position < stages.length - 1 ? move(1) : void 0
		});
		page.querySelector("[data-rd=\"return-course\"]")?.addEventListener("click", () => ctx.go("courses"));
		if (state.tab === "follow") mountFollow(page, ctx, state, sentences, bind, cleanup);
		else if (state.tab === "paragraph") mountParagraph(page, ctx, state, nodes, bind, cleanup);
		else mountMovie(page, ctx, state, bind, cleanup);
	}
	//#endregion
	//#region outputs/dadu-reading/classroom-content.mjs
	const xuanPaperImage = {
		src: "media/classroom-culture-xuan-paper.webp",
		alt: "左边是树皮和稻草，中间两位工匠抬起沥水的竹帘，右边叠着做好的宣纸。"
	};
	const xuanPaperSource = {
		label: "中国非物质文化遗产网 · 宣纸制作技艺",
		url: "https://www.ihchina.cn/news_1_details/22217.html"
	};
	const xuanPaperSteps = [
		{
			title: "纸的原料",
			text: "传统宣纸以青檀树皮和稻草为主要原料。",
			highlight: "青檀树皮和稻草",
			speech: "林溪用一张纸折出了小船。一张纸又是怎么来的呢？我们到安徽泾县，看看传统宣纸是怎么做的。先看图的左下角。那些弯弯的是青檀树的树皮，旁边一捆是稻草。这些材料经过处理，里面的纤维可以用来做纸。",
			focus: {
				x: 22,
				y: 84
			}
		},
		{
			title: "捞起一张纸",
			text: "竹帘让水漏下，纤维留在帘上，形成湿纸。",
			highlight: "纤维留在帘上",
			speech: "看中间那张竹帘。工匠把处理过的原料做成纸浆，用竹帘从浆水里捞出薄薄的一层。水从帘缝漏下去，纤维留在帘上，成了一张湿纸。这个动作叫捞纸。湿纸还要经过压水和干燥等工序。",
			focus: {
				x: 51,
				y: 47
			}
		},
		{
			title: "纸的用处",
			text: "宣纸常用来写毛笔字和画水墨画。",
			highlight: "写毛笔字和画水墨画",
			speech: "看右下角，做好的宣纸已经叠起来了，旁边放着毛笔。林溪那张纸可以折船，而这种传统的宣纸，会吸收笔里的墨，常用来写毛笔字和画水墨画。你在哪里见过毛笔字呢？",
			focus: {
				x: 78,
				y: 79
			}
		}
	];
	const workshopQuiz = {
		prompt: "从浆水里抬起竹帘后，什么留在帘上形成了湿纸？",
		choices: [
			"大块的树皮",
			"细细的纤维",
			"流走的水"
		],
		correctIndex: 1,
		feedback: "你看懂了捞纸的关键。水漏下去，留在帘上的纤维形成了一张湿纸。",
		correction: "再看看竹帘上的薄薄一层。水从帘缝漏下去，纤维留在帘上，形成湿纸。"
	};
	const elementarySteps = [
		"林溪能用纸折小船。那纸是怎么来的呢？看左下角，树皮旁边有一捆稻草。做宣纸时，工匠会用到这两样东西。",
		"看看中间。工匠用竹帘捞起纸浆。水滴下去了，细细的纤维留在上面，变成一张湿纸。把它弄干，就是我们能拿在手里的纸啦。",
		"看右下角，那一叠是做好的宣纸，旁边放着毛笔。宣纸常用来写毛笔字，也能画水墨画。"
	];
	const byLesson = {
		"paper-boat-12": {
			steps: xuanPaperSteps.map((step, index) => ({
				...step,
				speech: elementarySteps[index]
			})),
			quiz: {
				prompt: "图右边的宣纸，常用来做什么？",
				choices: [
					"当作竹帘捞纸",
					"写毛笔字",
					"做装水的桶"
				],
				correctIndex: 1,
				feedback: "对啦，宣纸常用来写毛笔字，也可以画水墨画。",
				correction: "看看纸旁边的毛笔。做好的宣纸可以拿来写毛笔字。"
			}
		},
		"paper-boat-34": {
			steps: xuanPaperSteps,
			quiz: workshopQuiz
		},
		"paper-boat-56": {
			steps: xuanPaperSteps.map((step, index) => index === 2 ? {
				...step,
				text: "宣纸善于吸墨，可以表现墨色的浓淡。",
				highlight: "墨色的浓淡",
				speech: "最后看到右边的宣纸和毛笔。宣纸能吸收墨水，墨落在纸上会慢慢洇开。画的人可以控制笔里的水和墨，在同一张纸上画出浓淡不同的墨色。你看，纸的特点，也会影响一幅画的样子。"
			} : step),
			quiz: {
				prompt: "宣纸适合表现墨色的浓淡，和它的哪个特点关系最直接？",
				choices: [
					"善于吸墨",
					"原料加工需要时间",
					"折痕可以把纸折出形状"
				],
				correctIndex: 0,
				feedback: "对。宣纸吸墨，水和墨在纸上散开的程度不同，就能形成浓淡的层次。",
				correction: "想想墨落在纸上会发生什么。宣纸善于吸墨，画家可以用不同的水墨比例表现浓淡。"
			}
		}
	};
	function getCultureLesson(lessonId) {
		const content = byLesson[lessonId];
		if (!Object.hasOwn(byLesson, lessonId)) return null;
		return {
			title: "一张纸的来历",
			eyebrow: "安徽泾县 · 传统手工宣纸",
			image: xuanPaperImage,
			source: xuanPaperSource,
			...content
		};
	}
	function classroomCulture(lessonId, author, materials = {}) {
		if (Object.hasOwn(materials, "culture")) return materials.culture;
		const culture = author?.cultureApproved || getCultureLesson(lessonId);
		return culture && culture.enabled !== false ? culture : null;
	}
	//#endregion
	//#region outputs/dadu-reading/exam.mjs
	const control = (id, label, { primary = false, disabled = false } = {}) => `<button type="button" class="btn${primary ? " primary" : ""}" data-exam-action="${id}"${disabled ? " disabled" : ""}>${label}</button>`;
	function practiceState(ctx) {
		const practice = ctx.state.practice ??= {
			index: 0,
			answers: {},
			report: null
		};
		practice.answers ??= {};
		if (!ctx.lesson.questions[practice.index]) practice.index = 0;
		return practice;
	}
	function answerFor(question, answer) {
		if (!answer?.trim()) return "待作答";
		const choice = question.options?.find(({ id }) => id === answer);
		return choice ? `${choice.id.toUpperCase()}. ${choice.text}` : answer;
	}
	function questionNumbers(lesson, practice, checking = false) {
		return lesson.questions.map((question, index) => {
			const answered = Boolean(practice.answers[question.id]?.trim());
			const current = !checking && index === practice.index;
			const description = `第 ${index + 1} 题，${answered ? "已作答" : "未作答"}`;
			return `<button type="button" class="exam-number${answered ? " exam-number-answered" : ""}${current ? " exam-number-current" : ""}${checking && !answered ? " exam-number-blank" : ""}" data-exam-question="${index}" aria-label="${description}"${current ? " aria-current=\"step\"" : ""}>${index + 1}</button>`;
		}).join("");
	}
	function questionDialog(lesson, practice) {
		return `<dialog class="exam-dialog exam-question-dialog" id="exam-question-dialog" aria-labelledby="exam-answer-card-title">
    <div class="exam-dialog-head">
      <h2 id="exam-answer-card-title">答题卡</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭答题卡">×</button>
    </div>
    <div class="exam-numbers">${questionNumbers(lesson, practice)}</div>
    <ul class="exam-legend">
      <li><span class="exam-number-answered"></span>已作答</li>
      <li><span></span>未作答</li>
      <li><span class="exam-number-current"></span>当前题</li>
    </ul>
  </dialog>`;
	}
	function articleDialog(lesson) {
		return `<dialog class="exam-dialog exam-material-dialog" id="exam-material-dialog" aria-labelledby="exam-material-title">
    <div class="exam-dialog-head">
      <h2 id="exam-material-title">${esc(lesson.title)}</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭阅读材料">×</button>
    </div>
    <article class="exam-material">
      ${lesson.paragraphs.map((paragraph) => `<p>${esc(paragraph.text)}</p>`).join("")}
    </article>
  </dialog>`;
	}
	function figureDialog(figure) {
		if (!figure) return "";
		return `<dialog class="exam-dialog exam-figure-dialog" id="exam-figure-dialog" aria-labelledby="exam-figure-title">
    <div class="exam-dialog-head"><h2 id="exam-figure-title">题图</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭题图">×</button>
    </div>
    <img src="${esc(figure.src)}" alt="${esc(figure.alt)}">
  </dialog>`;
	}
	function showPractice(ctx, lesson, practice) {
		const question = lesson.questions[practice.index];
		const figure = question.figure;
		const answer = practice.answers[question.id] ?? "";
		const last = practice.index === lesson.questions.length - 1;
		const check = practice.returnToCheck || last;
		const progress = `<strong class="exam-counter">第 ${practice.index + 1} 题 / 共 ${lesson.questions.length} 题</strong>`;
		const answerCard = `<button type="button" class="btn primary exam-card-button" data-exam-action="answer-card" aria-haspopup="dialog">${icon("grid", 18)}答题卡</button>`;
		const questionField = question.options ? `<fieldset class="exam-choices">
        <legend class="sr-only">选一个答案</legend>
        ${question.options.map((option) => `<label class="exam-option">
          <input type="radio" name="exam-choice" value="${esc(option.id)}"${option.id === answer ? " checked" : ""}>
          <span class="exam-option-letter">${esc(option.id.toUpperCase())}</span>
          <span>${esc(option.text)}</span>
        </label>`).join("")}
      </fieldset>` : `<label class="sr-only" for="exam-answer">你的作答</label>
       <textarea id="exam-answer" class="exam-answer" rows="3" placeholder="请写下你的答案">${esc(answer)}</textarea>`;
		ctx.root.innerHTML = `<section class="exam-screen">
    ${header({
			title: "应试模拟",
			back: "courses",
			middle: progress,
			right: answerCard
		})}
    <main class="exam-main exam-question" aria-describedby="exam-page-hint">
      <div class="exam-prompt${figure ? " exam-prompt-illustrated" : ""}">
        <div class="exam-prompt-copy">
          <button type="button" class="exam-material-button" data-exam-action="material" aria-haspopup="dialog">${icon("book", 18)}阅读材料</button>
          <h1 tabindex="-1">${esc(question.prompt)}</h1>
        </div>
        ${figure ? `<button class="exam-question-image" type="button" aria-label="放大题图" aria-haspopup="dialog" data-exam-action="figure">
          <img src="${esc(figure.src)}" alt="${esc(figure.alt)}"><span>${icon("eye", 19)}</span>
        </button>` : ""}
      </div>
      ${questionField}
    </main>
    <footer class="exam-footer">
      ${control("previous", `${icon("back", 16)}上一题`, { disabled: practice.index === 0 })}
      <span id="exam-page-hint" class="exam-page-hint">左右滑动翻题</span>
      ${control(check ? "check" : "next", `${check ? "检查作答" : "下一题"}${icon("arrow", 16)}`, { primary: true })}
    </footer>
    ${questionDialog(lesson, practice)}
    ${articleDialog(lesson)}
    ${figureDialog(figure)}
  </section>`;
	}
	function showCheck(ctx, lesson, practice) {
		const missing = lesson.questions.flatMap((question, index) => !practice.answers[question.id]?.trim() ? [index] : []);
		const summary = missing.length ? `<p class="exam-missing">${missing.length === 1 ? `第 ${missing[0] + 1} 题未作答` : `还有 ${missing.length} 题未作答`}</p>` : "<p class=\"exam-all-answered\">全部题目已作答</p>";
		ctx.root.innerHTML = `<section class="exam-screen">
    ${header({
			title: "应试模拟",
			back: "practice",
			middle: "<strong class=\"exam-counter\">检查作答</strong>"
		})}
    <main class="exam-main exam-check">
      <div class="exam-check-header">
        <h1>已答 ${lesson.questions.length - missing.length} / ${lesson.questions.length} 题</h1>
        <div>
          <div class="exam-numbers">${questionNumbers(lesson, practice, true)}</div>
          ${summary}
        </div>
      </div>
      <ol class="exam-check-list">
        ${lesson.questions.map((question, index) => `<li${index === practice.index ? " data-exam-last-question" : ""}>
             <strong>第 ${index + 1} 题</strong>
             <p>${esc(answerFor(question, practice.answers[question.id]))}</p>
             <button type="button" class="exam-edit" data-exam-question="${index}" aria-label="修改第 ${index + 1} 题">${practice.answers[question.id]?.trim() ? "修改" : "去作答"}</button>
           </li>`).join("")}
      </ol>
    </main>
    <footer class="exam-footer">
      ${missing.length ? `<button type="button" class="btn" data-exam-question="${missing[0]}">去补第 ${missing[0] + 1} 题</button>` : control("return", "返回作答")}
      ${control("submit", "提交试卷", {
			primary: true,
			disabled: missing.length > 0
		})}
    </footer>
  </section>`;
	}
	function assessment(report, hasClass) {
		if (report.score === report.max) return "你找到了文中的关键线索，也把理由说清楚了。下次读到新文章，可以试着用同样的读法找线索。";
		if (report.score === 0) return hasClass ? "我们可以从一条原文线索开始。精讲时，老师会带你找到能帮助作答的句子。" : "可以从一条原文线索开始。对照每道题的解析，试着找出能帮助作答的句子。";
		if (report.results.some((result) => result.matched.some(({ id }) => id === "water-before") && result.missing.some(({ id }) => id === "water-after"))) return "你找到了文中的关键信息。比较前后变化时，可以把两处线索都说清。";
		const topic = report.focus[0]?.title;
		return topic ? `你已经找到了部分线索。接下来可以练习「${topic}」，把答案说得更清楚。` : "你已经找到了部分线索。回到原文看看，还可以补上哪条依据。";
	}
	function showReport(ctx, lesson, report) {
		const hasClass = ctx.course?.items.some((item) => item.route === "class") ?? true;
		const complete = hasClass && Boolean(ctx.state.classroom?.complete);
		const culture = complete && classroomCulture(lesson.id, ctx.author, ctx.state.classroom.materials);
		const next = !hasClass ? control("courses", `返回课程目录${icon("arrow", 17)}`, { primary: true }) : complete ? `<p class="exam-class-complete">${icon("check", 18)}已完成 AI 精讲</p>
        ${culture ? "<a class=\"btn secondary\" href=\"#/class/culture\">回看文化常识</a>" : ""}` : control("whole-class", `逐题 AI 精讲${icon("arrow", 17)}`, { primary: true });
		ctx.root.innerHTML = `<section class="exam-screen">
    ${header({
			title: "练习报告",
			back: "courses",
			middle: esc(lesson.title)
		})}
    <main class="exam-main exam-report">
      <aside class="exam-overview">
        <h1>整体评价</h1>
        <p class="exam-score">${report.score} / ${report.max} 分</p>
        <p class="exam-assessment">${esc(assessment(report, hasClass))}</p>
        ${next}
      </aside>
      <section class="exam-result-list" aria-label="逐题报告">
        ${report.results.map((result, index) => {
			const question = lesson.questions.find(({ id }) => id === result.id);
			if (!question) return "";
			return `<article class="exam-result">
            <div class="exam-result-heading">
              <h2><span>第 ${index + 1} 题</span><strong>${esc(question.prompt)}</strong></h2>
              ${complete ? `<button type="button" class="btn exam-rewatch" data-exam-review="${index + 1}" aria-label="回看第 ${index + 1} 题精讲">回看本题精讲 ${icon("play", 14)}</button>` : ""}
            </div>
            <dl class="exam-result-detail">
              <div><dt>${question.options ? "你的选择" : "你的作答"}</dt><dd>${esc(answerFor(question, result.answer))}</dd></div>
              <div><dt>解析</dt><dd>${esc(question.explanation)}</dd></div>
            </dl>
          </article>`;
		}).join("")}
      </section>
    </main>
  </section>`;
	}
	function showEmpty(ctx, route) {
		ctx.root.innerHTML = `<section class="exam-screen">
    ${header({
			title: route === "report" ? "练习报告" : "应试模拟",
			back: "courses"
		})}
    <main class="exam-main exam-empty">
      <p>${route === "report" ? "交卷以后就能查看报告。" : "这节课还没有练习题。"}</p>
      ${control(route === "report" && ctx.lesson.questions.length ? "return" : "courses", route === "report" && ctx.lesson.questions.length ? "先去作答" : "返回课程目录", { primary: true })}
    </main>
  </section>`;
	}
	function attachDialogDismissal(screen) {
		for (const dialog of screen.querySelectorAll("dialog")) dialog.addEventListener("click", (event) => {
			if (event.target !== dialog) return;
			const box = dialog.getBoundingClientRect();
			if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
		});
	}
	function submit(ctx, lesson, practice) {
		if (practice.report) {
			ctx.go("report");
			return;
		}
		const next = transition({
			phase: "practice",
			day: (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" }),
			answers: practice.answers
		}, lesson, { type: "SUBMIT" });
		if (next.report) {
			practice.report = next.report;
			practice.returnToCheck = false;
			ctx.save();
			ctx.go("report");
		}
	}
	function renderExam(ctx) {
		const { lesson, route } = ctx;
		const practice = practiceState(ctx);
		const report = practice.report;
		if (report) showReport(ctx, lesson, report);
		else if (route === "report" || !lesson.questions.length) showEmpty(ctx, route);
		else if (route === "check") showCheck(ctx, lesson, practice);
		else showPractice(ctx, lesson, practice);
		const screen = ctx.root.querySelector(".exam-screen");
		attachDialogDismissal(screen);
		const moveQuestion = (index) => {
			if (!lesson.questions[index] || report) return;
			const turn = () => {
				if (!screen.isConnected) return;
				practice.index = index;
				if (route === "check") practice.returnToCheck = true;
				ctx.save();
				if (route === "practice") {
					screen.querySelector("dialog[open]")?.close();
					ctx.render();
					ctx.root.querySelector(".exam-question h1")?.focus({ preventScroll: true });
				} else ctx.go("practice");
			};
			const direction = Math.sign(index - practice.index);
			if (route === "practice" && direction) ctx.turnPage(direction, turn);
			else turn();
		};
		const saveAnswer = (answer) => {
			if (report || route !== "practice") return;
			const { id } = lesson.questions[practice.index];
			practice.answers = {
				...practice.answers,
				[id]: answer
			};
			ctx.save();
			const liveCard = screen.querySelector(".exam-question-dialog .exam-numbers");
			if (liveCard) liveCard.innerHTML = questionNumbers(lesson, practice);
		};
		screen.addEventListener("change", (event) => {
			if (event.target.name === "exam-choice") saveAnswer(event.target.value);
		});
		screen.addEventListener("input", (event) => {
			if (event.target.id === "exam-answer") saveAnswer(event.target.value);
		});
		const openAnswerCard = () => {
			const trigger = screen.querySelector(".exam-card-button").getBoundingClientRect();
			const dialog = screen.querySelector("#exam-question-dialog");
			dialog.style.setProperty("--exam-card-top", `${trigger.bottom + 4}px`);
			dialog.style.setProperty("--exam-card-right", `${Math.max(12, window.innerWidth - trigger.right)}px`);
			dialog.showModal();
		};
		const actions = {
			"answer-card": openAnswerCard,
			material: () => screen.querySelector("#exam-material-dialog").showModal(),
			figure: () => screen.querySelector("#exam-figure-dialog")?.showModal(),
			"close-dialog": () => screen.querySelector("dialog[open]")?.close(),
			previous: () => moveQuestion(practice.index - 1),
			next: () => moveQuestion(practice.index + 1),
			check: () => {
				practice.returnToCheck = false;
				ctx.save();
				ctx.go("check");
			},
			return: () => {
				practice.returnToCheck = false;
				ctx.save();
				ctx.go("practice");
			},
			submit: () => submit(ctx, lesson, practice),
			"whole-class": () => ctx.go("class"),
			courses: () => ctx.go("courses")
		};
		const questionPage = screen.querySelector(".exam-question");
		if (questionPage) ctx.bindPages(questionPage, {
			previous: practice.index > 0 ? actions.previous : void 0,
			next: practice.index < lesson.questions.length - 1 ? actions.next : void 0
		});
		screen.addEventListener("click", (event) => {
			const control = event.target.closest("button");
			if (!control) return;
			const { examAction, examQuestion, examReview } = control.dataset;
			if (examQuestion !== void 0) moveQuestion(Number(examQuestion));
			else if (examReview && ctx.state.classroom?.complete) ctx.go(`class/${examReview}`);
			else if (examAction && !control.disabled) actions[examAction]?.();
		});
		const last = screen.querySelector("[data-exam-last-question]");
		if (route === "check" && last && practice.index > 2) {
			const list = screen.querySelector(".exam-check-list");
			list.scrollTop = Math.max(0, last.offsetTop - list.firstElementChild.offsetTop - list.clientHeight / 2);
		}
	}
	//#endregion
	//#region outputs/dadu-reading/classroom-board.mjs
	function marked(text, highlights) {
		const words = [...new Set((Array.isArray(highlights) ? highlights : [highlights]).filter(Boolean))];
		if (!words.length) return esc(text);
		const literals = words.sort((first, second) => second.length - first.length).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
		return String(text ?? "").split(new RegExp(`(${literals.join("|")})`, "g")).map((piece, index) => index % 2 ? `<mark>${esc(piece)}</mark>` : esc(piece)).join("");
	}
	function renderLine(step, position, current, map) {
		const label = map ? step.label || step.title : step.title;
		return `<li class="cb-line${current ? " cb-current" : ""}"${current ? " aria-current=\"step\"" : ""}>
    ${map ? "<span class=\"cb-connector\" aria-hidden=\"true\"></span>" : `<span class="cb-line-number" aria-hidden="true">${position + 1}</span>`}
    <div class="cb-line-copy"><h3>${marked(label, step.highlight)}</h3>
      ${step.body ? `<p>${marked(step.body, step.highlight)}</p>` : ""}
      ${step.quote ? `<blockquote>${marked(step.quote, step.highlight)}</blockquote>` : ""}
    </div>
  </li>`;
	}
	function renderCue(cue) {
		if (typeof cue === "string" && cue) return `<figcaption class="cb-caption">${esc(cue)}</figcaption>`;
		if (!cue?.label || !Number.isFinite(cue.x) || !Number.isFinite(cue.y)) return "";
		return `<figcaption class="cb-cue" style="--cue-x:${Math.max(12, Math.min(88, cue.x))}%;--cue-y:${Math.max(14, Math.min(86, cue.y))}%">${esc(cue.label)}</figcaption>`;
	}
	function figureFor(visibleSteps, current, art) {
		const illustratedStep = visibleSteps.findLast(({ image }) => image);
		const image = illustratedStep?.image || art?.src;
		if (!image) return "";
		const alt = illustratedStep?.imageAlt || art?.alt || "";
		return `<figure class="cb-figure${(illustratedStep?.imageFit || art?.fit) === "contain" ? " cb-contain" : ""}"><img src="${esc(image)}" alt="${esc(alt)}" draggable="false">${renderCue(current.cue)}</figure>`;
	}
	const playOptions = {
		idle: ["play", "播放讲解"],
		loading: ["pause", "暂停"],
		playing: ["pause", "暂停"],
		paused: ["play", "继续听"]
	};
	function updateClassroomBoardStatus(boardElement, status) {
		if (!boardElement || !Object.hasOwn(playOptions, status)) return;
		boardElement.dataset.boardStatus = status;
		const button = boardElement.querySelector("[data-board-action=\"play\"]");
		if (!button) return;
		const [symbol, label] = playOptions[status];
		button.innerHTML = `${icon(symbol, 18)}<span>${label}</span>`;
	}
	function revealCurrentBoardLine(boardElement) {
		const canvas = boardElement?.querySelector(".cb-canvas");
		const writing = canvas?.querySelector(".cb-writing");
		const scrollArea = writing && writing.scrollHeight > writing.clientHeight ? writing : canvas;
		const current = scrollArea?.querySelector(".cb-current");
		if (!current || scrollArea.scrollHeight <= scrollArea.clientHeight) return;
		const viewport = scrollArea.getBoundingClientRect();
		const line = current.getBoundingClientRect();
		if (line.top < viewport.top) scrollArea.scrollTop -= viewport.top - line.top;
		else if (line.bottom > viewport.bottom) scrollArea.scrollTop += Math.min(line.bottom - viewport.bottom + 8, line.top - viewport.top);
	}
	function transport({ status, steps, index, unlockedIndex, canAdvance, controls }) {
		const [symbol, label] = playOptions[status] ?? playOptions.idle;
		const dots = steps.map((step, position) => `<button type="button" class="cb-dot" data-board-step="${position}"
    aria-label="第 ${position + 1} 步 ${esc(step.title)}"${position === index ? " aria-current=\"step\"" : ""}${position > unlockedIndex ? " disabled" : ""}>
    <span>${position + 1}</span></button>`).join("");
		return `<div class="cb-transport">
    <div class="cb-nav" aria-label="讲解播放控制">
      <button type="button" class="cb-nav-icon" data-board-action="previous" aria-label="上一步"${index === 0 ? " disabled" : ""}>${icon("back", 17)}</button>
      <button type="button" class="cb-play" data-board-action="play">${icon(symbol, 18)}<span>${label}</span></button>
      <button type="button" class="cb-nav-icon" data-board-action="next" aria-label="下一步"${!canAdvance || index === steps.length - 1 ? " disabled" : ""}>${icon("arrow", 17)}</button>
    </div>
    <div class="cb-progress" aria-label="讲解进度">${dots}</div>
    ${controls ? `<div class="cb-actions">${controls}</div>` : ""}
  </div>`;
	}
	function renderClassroomBoard({ mode = "board", title, subtitle = "", steps, index = 0, unlockedIndex = index, playing = false, status = playing ? "playing" : "idle", canAdvance = true, interactive = true, art, speech, controls = "" }) {
		if (!steps?.length) return "";
		const active = Math.max(0, Math.min(index, steps.length - 1));
		const visible = steps.slice(0, active + 1);
		const step = steps[active];
		const map = mode === "map";
		const figure = figureFor(visible, step, art);
		const caption = speech ?? step.narration ?? "";
		const lines = visible.map((line, position) => renderLine(line, position, position === active, map)).join("");
		return `<section class="cb-board${map ? " cb-map" : ""}" data-class-board data-board-status="${esc(status)}" aria-label="${esc(title || (map ? "思维导图" : "课堂板书"))}">
    <div class="cb-canvas">
      <header class="cb-heading"><span class="cb-mode">${icon(map ? "link" : "pen", 15)}${map ? "思维导图" : "课堂板书"}</span>
        ${subtitle ? `<span class="cb-subtitle">${esc(subtitle)}</span>` : ""}
        ${!map && title ? `<h2>${esc(title)}</h2>` : ""}
      </header>
      <div class="cb-visuals${figure ? " cb-has-art" : ""}">
        <div class="cb-writing">
          ${map ? `<div class="cb-root"><span>${esc(title)}</span></div>` : ""}
          <ol class="cb-lines" aria-label="${map ? "思维导图分支" : "板书内容"}">${lines}</ol>
        </div>
        ${figure}
      </div>
    </div>
    <div class="cb-narration" aria-live="polite"><span class="cb-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p data-cl-speech>${esc(caption)}</p>${teacherArt({
			className: "cb-teacher",
			alt: ""
		})}</div>
    ${interactive ? transport({
			status,
			steps,
			index: active,
			unlockedIndex,
			canAdvance,
			controls
		}) : controls}
  </section>`;
	}
	//#endregion
	//#region outputs/dadu-reading/classroom-steps.mjs
	const evidenceArt = "media/classroom-water-evidence.webp";
	const storyFocus = {
		"paper-boat-12": [
			["放在哪里", "花园边的小水沟"],
			["先想怎么", "用树枝推它吧"],
			["为什么停", "一堆树叶堵住了水沟"],
			["哪里", "后面的水很浅"],
			[
				"做了什么",
				"拨开树叶",
				"托着纸船漂过了弯"
			],
			["最先发生", "林溪把一只黄色的纸船放进花园边的小水沟"]
		],
		"paper-boat-34": [
			["从哪里", "花园边的小水沟"],
			[
				"哪组细节",
				"落叶前的水越积越高",
				"落叶后却只剩一层浅水"
			],
			[
				"眼前的什么问题",
				"纸船忽然停住了",
				"推一把，它就过去了"
			],
			[
				"先后关系",
				"轻轻拨开落叶",
				"积着的水顺着水沟流下去",
				"托着纸船拐过了弯"
			],
			[
				"分别",
				"落叶前的水越积越高",
				"落叶后却只剩一层浅水"
			],
			[
				"为什么",
				"落叶挤在弯道里",
				"轻轻拨开落叶",
				"托着纸船拐过了弯"
			]
		],
		"paper-boat-56": [
			[
				"有什么作用",
				"船头来回摆着",
				"怎么也过不去"
			],
			[
				"原文线索",
				"落叶前的水越积越高",
				"下游却浅得露出了几粒石子"
			],
			[
				"着眼点",
				"推一把不就过去了",
				"枝尖挑开落叶"
			],
			[
				"具体指什么",
				"积水顺着露出的沟槽往下淌",
				"纸船随着水流绕过了弯道"
			],
			[
				"两处水位细节",
				"落叶前的水越积越高",
				"下游却浅得露出了几粒石子"
			],
			[
				"具体行动",
				"她沿着水沟又看了一眼",
				"枝尖挑开落叶"
			]
		]
	};
	function describeGap(result) {
		if (!result?.matched?.length || !result.missing?.length) return "";
		return `你已经说到了${result.matched.map(({ label }) => label).join("、")}，我们接着补上剩下的线索。`;
	}
	function evidenceSteps(lesson, question) {
		const [focus, ...phrases] = storyFocus[lesson.id]?.[lesson.questions.indexOf(question)] || [];
		const paragraphs = lesson.paragraphs.filter(({ id }) => question.evidence?.includes(id));
		const contrast = phrases.some((text) => text.includes("越积越高")) && phrases.some((text) => /浅水|石子/u.test(text));
		return {
			focus,
			points: phrases.flatMap((quote, index) => {
				const paragraph = paragraphs.find(({ text }) => text.includes(quote));
				if (!paragraph) return [];
				const position = lesson.paragraphs.indexOf(paragraph) + 1;
				return [{
					title: contrast ? index === 0 ? "看落叶前" : "看落叶后" : phrases.length > 1 ? `证据 ${index + 1}` : "找原文证据",
					body: `第 ${position} 段`,
					quote,
					highlight: quote,
					narration: contrast ? index === 0 ? `我们先看落叶前面。第 ${position} 段说，${quote}。` : `再把目光移到落叶后面。${quote}。` : `在第 ${position} 段找这句话。${quote}。`,
					...contrast ? {
						image: evidenceArt,
						imageAlt: "落叶挡住水流，前面积水、后面水浅的示意图",
						cue: index === 0 ? {
							x: 27,
							y: 39,
							label: "落叶前"
						} : {
							x: 79,
							y: 46,
							label: "落叶后"
						}
					} : {}
				}];
			})
		};
	}
	function createReviewSteps(lesson, question, result, config, turn, { replay = false } = {}) {
		const needsHelp = result && result.score < result.max && !replay;
		const resolved = ["passed", "model"].includes(turn?.outcome);
		if (!needsHelp && config.boardSteps?.length) return config.boardSteps;
		const { focus, points } = evidenceSteps(lesson, question);
		const reading = {
			title: "读清题意",
			body: question.prompt,
			highlight: focus,
			narration: `先看看这道题。${question.prompt}${focus ? `留意「${focus}」这几个字。` : ""}`
		};
		if (needsHelp && !resolved) {
			const locations = [...new Set(points.map(({ body }) => body))].join("、");
			const clue = locations ? [{
				title: "回到原文",
				body: `到${locations}找线索`,
				highlight: locations,
				narration: `${describeGap(result)}我们一起回到课文的${locations}看看。`
			}] : [];
			const prompt = turn?.feedback || config.hint;
			return [
				reading,
				...clue,
				{
					title: "轮到你说",
					body: prompt,
					narration: prompt
				}
			];
		}
		const response = needsHelp ? turn?.feedback : config.explanation;
		const summary = config.model || config.explanation;
		const spokenSummary = response && response !== summary ? `${response.replace(/[。！？]+$/u, "")}。完整说一遍：${summary}` : summary;
		return [
			reading,
			...points,
			{
				title: turn?.outcome === "model" ? "老师示范" : "把答案说完整",
				body: summary,
				highlight: (question.points || []).map(({ label }) => label).filter((label) => summary.includes(label)),
				narration: spokenSummary
			}
		];
	}
	function createTopicSteps(lesson, topic, config) {
		if (config.boardSteps?.length) return config.boardSteps;
		const questions = lesson.questions.flatMap((question, index) => question.topicId === topic.id ? [`第 ${index + 1} 题`] : []);
		const method = {
			title: "读题定方向",
			body: config.method,
			narration: `${questions.length ? `刚才的${questions.join("、")}，都用到了这个办法。` : ""}${config.method}`
		};
		const art = config.annotations || [];
		const isContrast = art.length >= 2 && art[0].label === "落叶前";
		return [
			method,
			...art.map(({ label, text }, index) => ({
				title: label,
				body: text,
				highlight: text,
				narration: isContrast ? index === 0 ? `先看落叶前面：${text}。` : `再看落叶后面：${text}。想想，这两处放在一起说明了什么？` : `接着看「${label}」：${text}。`,
				...isContrast ? { cue: index === 0 ? {
					x: 27,
					y: 39,
					label
				} : {
					x: 79,
					y: 46,
					label
				} } : {}
			})),
			{
				title: "组织答案",
				body: config.conclusion,
				highlight: config.conclusion,
				narration: `把刚才的线索合起来：${config.conclusion}。${topic.example || ""}`
			}
		];
	}
	function createCultureSteps(culture) {
		return culture.steps.map(({ title, text, speech, highlight, image, focus }) => ({
			title,
			body: text,
			highlight,
			narration: speech || text,
			image: image?.src,
			imageAlt: image?.alt,
			cue: focus && {
				...focus,
				label: title
			}
		}));
	}
	//#endregion
	//#region outputs/dadu-reading/classroom-playback.mjs
	const sessions = /* @__PURE__ */ new WeakMap();
	function playbackSession(root, reportKey) {
		let session = sessions.get(root);
		if (!session || session.reportKey !== reportKey) {
			session = {
				reportKey,
				replayPositions: {},
				playNext: false
			};
			sessions.set(root, session);
		}
		return session;
	}
	function queueBoardPlayback(ctx, state) {
		playbackSession(ctx.root, state.reportKey).playNext = true;
	}
	function renderTeachingBoard(ctx, state, key, props, { replay = false, openAtEnd = false } = {}) {
		const session = playbackSession(ctx.root, state.reportKey);
		const positions = replay ? session.replayPositions : state.boardPositions ||= {};
		const saved = positions[key];
		const lastIndex = props.steps.length - 1;
		const index = Math.min(lastIndex, Math.max(0, saved?.index ?? (openAtEnd ? lastIndex : 0)));
		const unlockedIndex = Math.min(lastIndex, Math.max(index, saved?.unlockedIndex ?? index));
		session.slide = {
			positions,
			key,
			index,
			unlockedIndex,
			steps: props.steps,
			fallbackSpeech: props.speech
		};
		return renderClassroomBoard({
			...props,
			index,
			unlockedIndex,
			controls: index === lastIndex ? props.controls : "",
			speech: props.steps[index]?.narration || props.steps[index]?.body || props.speech
		});
	}
	function mountTeachingBoard(ctx, state) {
		const board = ctx.root.querySelector("[data-class-board]");
		if (!board) return null;
		revealCurrentBoardLine(board);
		const session = playbackSession(ctx.root, state.reportKey);
		const { positions, key, index, unlockedIndex, steps, fallbackSpeech } = session.slide;
		if (ctx.bindPages && index === 0 && steps.length > 1) board.querySelector(".cb-progress")?.insertAdjacentHTML("afterend", "<span class=\"cl-step-hint\" aria-hidden=\"true\">左滑看下一步</span>");
		let status = "idle";
		let generation = 0;
		let leadIn;
		function paintStatus(nextStatus) {
			status = nextStatus;
			if (board.isConnected) updateClassroomBoardStatus(board, status);
		}
		function jump(target, continuePlaying, focus) {
			if (!board.isConnected || target < 0 || target >= steps.length || target === index) return;
			clearTimeout(leadIn);
			generation += 1;
			ctx.stopSpeech();
			positions[key] = {
				index: target,
				unlockedIndex: Math.max(unlockedIndex, target)
			};
			ctx.save();
			session.playNext = continuePlaying;
			ctx.render();
			if (focus) {
				const nextBoard = ctx.root.querySelector("[data-class-board]");
				(nextBoard?.querySelector(`${focus}:not(:disabled)`) || nextBoard?.querySelector("[data-board-action=\"play\"]"))?.focus({ preventScroll: true });
			}
		}
		function play() {
			if (board.querySelector(".cl-listening")) return;
			const narration = board.querySelector("[data-cl-speech]")?.textContent.trim() || steps[index].narration || fallbackSpeech || steps[index].body;
			if (!narration) return;
			const attempt = ++generation;
			paintStatus("loading");
			ctx.say(narration, { onStart: () => {
				if (attempt === generation && status !== "paused") paintStatus("playing");
			} }).then((spoken) => {
				if (!board.isConnected || attempt !== generation || status === "paused") return;
				if (spoken && index + 1 < steps.length) leadIn = setTimeout(() => jump(index + 1, true), 650);
				else paintStatus("idle");
			});
		}
		if (session.playNext) {
			session.playNext = false;
			play();
		}
		return (target, { moveFocus = true } = {}) => {
			const action = target.dataset.boardAction;
			if (action === "play") {
				if (status === "loading" || status === "playing" || leadIn) {
					clearTimeout(leadIn);
					leadIn = void 0;
					ctx.pauseSpeech();
					paintStatus("paused");
				} else if (status === "paused" && ctx.resumeSpeech()) paintStatus("playing");
				else play();
				return true;
			}
			const continuing = status === "loading" || status === "playing" || Boolean(leadIn);
			if (action === "previous" || action === "next") {
				jump(index + (action === "next" ? 1 : -1), continuing, moveFocus && `[data-board-action="${action}"]`);
				return true;
			}
			if (target.hasAttribute("data-board-step")) {
				const selected = Number(target.dataset.boardStep);
				if (Number.isInteger(selected) && selected <= unlockedIndex) jump(selected, continuing, moveFocus && `[data-board-step="${selected}"]`);
				return true;
			}
			return false;
		};
	}
	//#endregion
	//#region outputs/dadu-reading/classroom-author.mjs
	function input(label, key, value = "", { required = false, limit = 160 } = {}) {
		return `<label class="au-step-field"><span>${esc(label)}</span><input data-aux-value="${key}" maxlength="${limit}" value="${esc(value)}"${required ? " required" : ""}></label>`;
	}
	function textarea(label, key, value = "", { required = false, limit = 400, placeholder = "" } = {}) {
		return `<label class="au-step-field"><span>${esc(label)}</span><textarea data-aux-value="${key}" rows="2" maxlength="${limit}" placeholder="${esc(placeholder)}"${required ? " required" : ""}>${esc(value)}</textarea></label>`;
	}
	function valueOf(element, key) {
		return element.querySelector(`[data-aux-value="${key}"]`)?.value.trim() ?? "";
	}
	function stepMarkup(step, culture) {
		const content = culture ? step.text : step.body;
		const narration = culture ? step.speech : step.narration;
		const highlights = Array.isArray(step.highlight) ? step.highlight.join("\n") : step.highlight;
		return `<li class="au-step-card" data-aux-step="${esc(JSON.stringify(step))}">
    <div class="au-step-card-head">
      <strong data-aux-step-number></strong>
      <div class="au-step-order">
        <button type="button" data-aux-action="up" aria-label="上移这一步">↑</button>
        <button type="button" data-aux-action="down" aria-label="下移这一步">↓</button>
        <button type="button" data-aux-action="remove" aria-label="删除这一步">${icon("close", 16)}</button>
      </div>
    </div>
    ${input("步骤标题", "title", step.title, {
			required: true,
			limit: 64
		})}
    <div class="au-step-writing">
      ${textarea("板书内容", "body", content, {
			required: true,
			limit: 240
		})}
      ${textarea("老师怎么讲", "narration", narration, {
			limit: 500,
			placeholder: "留空时朗读板书内容"
		})}
    </div>
    ${textarea("高亮词句（每行一处）", "highlight", highlights, {
			limit: 140,
			placeholder: "填入板书里的原词或短句"
		})}
  </li>`;
	}
	function stepsFields(steps, culture) {
		return `<div class="au-step-controls">
      <button class="btn secondary" type="button" data-aux-action="draft">${icon("spark", 16)}${culture ? "填入示例" : "从本节内容起草"}</button>
      <button class="btn secondary" type="button" data-aux-action="add">添加一步</button>
      <output class="au-step-notice" aria-live="polite"></output>
    </div>
    <ol class="au-step-list" data-aux-list>${steps.map((step) => stepMarkup(step, culture)).join("")}</ol>`;
	}
	function authorBoardFields(steps = []) {
		return `<details class="au-step-editor" data-aux-board>
    <summary>动态讲解 <small>${steps.length ? `${steps.length} 步` : "使用默认板书"}</small></summary>
    ${stepsFields(steps, false)}
  </details>`;
	}
	function readSteps(editor, culture) {
		return Array.from(editor.querySelectorAll("[data-aux-step]"), (row) => {
			const original = JSON.parse(row.dataset.auxStep);
			const phrases = valueOf(row, "highlight").split("\n").map((line) => line.trim()).filter(Boolean);
			const previousPhrases = Array.isArray(original.highlight) ? original.highlight : [original.highlight].filter(Boolean);
			let highlight = original.highlight;
			if (phrases.join("\n") !== previousPhrases.join("\n")) highlight = phrases.length > 1 ? phrases : phrases[0];
			const narration = valueOf(row, "narration");
			const result = {
				...original,
				title: valueOf(row, "title"),
				highlight
			};
			if (culture) return {
				...result,
				text: valueOf(row, "body"),
				speech: narration
			};
			return {
				...result,
				body: valueOf(row, "body"),
				narration: narration || void 0
			};
		});
	}
	function readAuthorBoard(form, fallback) {
		const editor = form.querySelector("[data-aux-board]");
		if (!editor) return Array.isArray(fallback) ? fallback : fallback?.boardSteps;
		const steps = readSteps(editor, false);
		return steps.length ? steps : void 0;
	}
	function updateStepOrder(editor) {
		const rows = [...editor.querySelectorAll("[data-aux-step]")];
		rows.forEach((row, index) => {
			row.querySelector("[data-aux-step-number]").textContent = `第 ${index + 1} 步`;
			row.querySelector("[data-aux-action=\"up\"]").disabled = index === 0;
			row.querySelector("[data-aux-action=\"down\"]").disabled = index === rows.length - 1;
		});
		const summary = editor.querySelector("summary small");
		if (summary) summary.textContent = rows.length ? `${rows.length} 步` : "使用默认板书";
	}
	function bindSteps(editor, { getDefaults, onChange, culture }) {
		const list = editor.querySelector("[data-aux-list]");
		const notice = editor.querySelector(".au-step-notice");
		updateStepOrder(editor);
		editor.addEventListener("click", (event) => {
			const button = event.target.closest("[data-aux-action]");
			if (!button || !editor.contains(button)) return;
			const row = button.closest("[data-aux-step]");
			const action = button.dataset.auxAction;
			let focus;
			if (action === "draft") {
				const defaults = getDefaults?.();
				const steps = Array.isArray(defaults) ? defaults : defaults?.steps || defaults?.boardSteps || [];
				if (!steps.length) {
					notice.textContent = "可以手动添加讲解步骤。";
					return;
				}
				if (list.children.length) {
					notice.textContent = "已保留现有步骤。";
					return;
				}
				list.innerHTML = steps.map((step) => stepMarkup(step, culture)).join("");
				notice.textContent = `已填入 ${steps.length} 步，可逐步调整。`;
			} else if (action === "add") {
				list.insertAdjacentHTML("beforeend", stepMarkup({}, culture));
				focus = list.lastElementChild.querySelector("input");
				notice.textContent = "";
			} else if (row && action === "remove") {
				focus = (row.nextElementSibling || row.previousElementSibling)?.querySelector("[data-aux-action=\"remove\"]") || editor.querySelector("[data-aux-action=\"add\"]");
				row.remove();
				notice.textContent = "已移除这一步。";
			} else if (row && action === "up" && row.previousElementSibling) {
				list.insertBefore(row, row.previousElementSibling);
				focus = row.querySelector("input");
			} else if (row && action === "down" && row.nextElementSibling) {
				list.insertBefore(row.nextElementSibling, row);
				focus = row.querySelector("input");
			} else return;
			updateStepOrder(editor);
			focus?.focus();
			onChange?.();
		});
	}
	function bindAuthorBoard(form, { getDefaults, onChange } = {}) {
		const editor = form.querySelector("[data-aux-board]");
		if (!editor) return;
		bindSteps(editor, {
			getDefaults,
			onChange,
			culture: false
		});
		editor.addEventListener("invalid", () => {
			editor.open = true;
		}, true);
	}
	const blankQuiz = () => ({
		prompt: "",
		choices: ["", ""],
		correctIndex: 0,
		feedback: "",
		correction: ""
	});
	function defaultCultureDraft(sample) {
		return {
			enabled: Boolean(sample?.steps?.length),
			title: "",
			eyebrow: "文化常识",
			steps: [],
			...structuredClone(sample ?? {})
		};
	}
	function authorCultureNav(_ctx, { type } = {}) {
		return `<button type="button" class="au-nav-head" data-au-select="culture:extension"${type === "culture" ? " aria-current=\"page\"" : ""}><span>3</span>文化常识<small>选配</small></button>`;
	}
	function cultureQuiz(quiz, retainedQuiz) {
		const item = quiz ?? retainedQuiz ?? blankQuiz();
		return `<section class="au-culture-quiz">
    <label class="au-switch"><span>随堂提问</span><input data-aux-quiz-toggle type="checkbox" role="switch"${quiz ? " checked" : ""}></label>
    <fieldset class="au-culture-quiz-fields" data-aux-quiz${quiz ? "" : " hidden disabled"}>
      <legend class="sr-only">随堂提问设置</legend>
      ${input("题干", "quiz-prompt", item.prompt, { required: true })}
      ${item.choices.map((choice, index) => `<div class="au-culture-option">
        <input type="radio" name="culture-answer" aria-label="将 ${String.fromCharCode(65 + index)} 设为正确答案" value="${index}"${item.correctIndex === index ? " checked" : ""}>
        ${input(`选项 ${String.fromCharCode(65 + index)}`, `quiz-choice-${index}`, choice, { required: true })}
      </div>`).join("")}
      ${textarea("答对怎么讲", "quiz-feedback", item.feedback, { required: true })}
      ${textarea("答错怎么提示", "quiz-correction", item.correction, { required: true })}
    </fieldset>
  </section>`;
	}
	function cultureFields(draft) {
		const image = draft.image?.src;
		const source = draft.source?.url?.startsWith("https://") ? draft.source : null;
		return `<fieldset class="au-culture-fields" data-aux-culture-fields${draft.enabled ? "" : " hidden disabled"}>
    <legend class="sr-only">文化常识讲解设置</legend>
    <div class="au-culture-intro${image ? " has-image" : ""}">
      <div>${input("主题", "culture-title", draft.title, {
			required: true,
			limit: 64
		})}
        ${source ? `<a class="au-culture-source" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${icon("link", 15)}${esc(source.label)}</a>` : ""}
      </div>
      ${image ? `<figure class="au-culture-image"><img src="${esc(image)}" alt="${esc(draft.image.alt ?? "")}" loading="lazy"></figure>` : ""}
    </div>
    <section class="au-step-editor" data-aux-culture-steps>
      <h2>板书步骤</h2>
      ${stepsFields(draft.steps, true)}
    </section>
    ${cultureQuiz(draft.quiz, draft.quizDraft)}
  </fieldset>`;
	}
	function cultureEditor(draft, { approved = false, dirty = false } = {}) {
		return `<form class="au-editor au-culture-editor" data-au-culture>
    <div class="au-editor-heading"><h1>文化常识</h1><span class="au-status" data-au-status>${dirty ? "草稿 · 待确认" : approved ? "已确认" : "待确认"}</span></div>
    <label class="au-switch"><span>在考点精讲后加入文化常识</span><input data-aux-culture-toggle type="checkbox" role="switch"${draft.enabled ? " checked" : ""}></label>
    ${cultureFields(draft)}
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview"${draft.enabled ? "" : " disabled"}>预览课堂</button><button class="btn primary" type="submit">确认文化常识</button></div>
  </form>`;
	}
	function readCulture(form, fallback) {
		const savedQuiz = fallback.quiz ?? fallback.quizDraft ?? blankQuiz();
		const cultureEnabled = form.querySelector("[data-aux-culture-toggle]").checked;
		const quizEnabled = form.querySelector("[data-aux-quiz-toggle]").checked;
		const editedQuiz = {
			prompt: valueOf(form, "quiz-prompt"),
			choices: savedQuiz.choices.map((_, index) => valueOf(form, `quiz-choice-${index}`)),
			correctIndex: Number(form.elements.namedItem("culture-answer").value),
			feedback: valueOf(form, "quiz-feedback"),
			correction: valueOf(form, "quiz-correction")
		};
		const hasQuizContent = editedQuiz.prompt || editedQuiz.feedback || editedQuiz.correction || editedQuiz.choices.some(Boolean);
		return {
			...fallback,
			enabled: cultureEnabled,
			title: valueOf(form, "culture-title"),
			steps: readSteps(form.querySelector("[data-aux-culture-steps]"), true),
			quiz: quizEnabled ? editedQuiz : void 0,
			quizDraft: !quizEnabled && hasQuizContent ? editedQuiz : void 0
		};
	}
	function bindCulture(form, { getDefaults, onChange } = {}) {
		const editor = form.querySelector("[data-aux-culture-steps]");
		const enable = form.querySelector("[data-aux-culture-toggle]");
		const quizToggle = form.querySelector("[data-aux-quiz-toggle]");
		const first = form.querySelector("[data-aux-culture-fields]");
		const quiz = form.querySelector("[data-aux-quiz]");
		const preview = form.querySelector("[data-au-action=\"preview\"]");
		const hasSteps = () => Boolean(editor.querySelector("[data-aux-step]"));
		const syncPreview = () => {
			preview.disabled = !enable.checked || !hasSteps();
		};
		const changed = () => {
			syncPreview();
			onChange?.();
		};
		syncPreview();
		bindSteps(editor, {
			getDefaults,
			onChange: changed,
			culture: true
		});
		enable.addEventListener("change", () => {
			first.hidden = first.disabled = !enable.checked;
			if (enable.checked && !hasSteps()) editor.querySelector("[data-aux-action=\"add\"]").click();
			else changed();
		});
		quizToggle.addEventListener("change", () => {
			quiz.hidden = quiz.disabled = !quizToggle.checked;
			onChange?.();
		});
		form.addEventListener("submit", (event) => {
			if (enable.checked && !hasSteps()) {
				event.preventDefault();
				event.stopImmediatePropagation();
				editor.querySelector("[data-aux-action=\"add\"]").click();
			}
		}, { capture: true });
	}
	//#endregion
	//#region outputs/dadu-reading/classroom.mjs
	const nextIcon = () => icon("arrow", 18);
	const button = (label, action, primary = false) => `<button class="btn${primary ? " primary" : ""}" type="button" data-cl-action="${action}">${esc(label)}</button>`;
	const classroomPageActions = [
		"next-review",
		"next-topic",
		"next-replay-topic",
		"quiz",
		"culture-quiz"
	];
	const classroomPageSelector = classroomPageActions.map((action) => `[data-cl-action="${action}"]:enabled`).join(", ");
	const waterEvidenceArt = "media/classroom-water-evidence.webp";
	const waterCauseArt = "media/classroom-water-cause.webp";
	function teachingImage(source) {
		if (source === "media/paper-boat-2.webp") return waterEvidenceArt;
		if (source === "media/paper-boat-3.webp") return waterCauseArt;
		return source;
	}
	function imageFor(question) {
		return teachingImage(`media/paper-boat-${(question.evidence?.at(-1) || "p2").slice(-1)}.webp`);
	}
	function evidenceFor(lesson, question) {
		return lesson.paragraphs.filter((line) => question.evidence?.includes(line.id)).map((line) => line.text);
	}
	function defaultTopic(lesson, topic) {
		if (topic.id === "evidence") return {
			method: "比较落叶前后两处水位",
			image: "media/paper-boat-2.webp",
			annotations: [{
				label: "落叶前",
				text: "水越积越高"
			}, {
				label: "落叶后",
				text: lesson.grades.includes(5) ? "浅得露出石子" : "只剩一层浅水"
			}],
			conclusion: "水流受阻",
			quizEnabled: true,
			quiz: {
				question: "哪组线索能说明水沟堵住了？",
				options: ["落叶前积水，落叶后水浅", "纸船是黄色的，地上有落叶"],
				correct: 0,
				feedback: "前面水积得高，后面却只有浅水，两处合起来说明水流受阻。"
			}
		};
		if (topic.id === "find") return {
			method: "看清题目问什么，再回原文找答案",
			image: "media/paper-boat-1.webp",
			annotations: [{
				label: "题目问",
				text: "纸船放在哪里"
			}, {
				label: "原文写",
				text: "花园边的小水沟"
			}],
			conclusion: "从原文找地点",
			quizEnabled: true,
			quiz: {
				question: "林溪把纸船放在哪里？",
				options: ["花园边的小水沟", "花园旁的石头上"],
				correct: 0,
				feedback: "第一段写着林溪把纸船放进花园边的小水沟，读到这一句就能找到答案。"
			}
		};
		const advanced = lesson.grades.includes(5);
		return {
			method: topic.method,
			image: "media/paper-boat-3.webp",
			annotations: advanced ? [{
				label: "先观察",
				text: "比较两边的水位"
			}, {
				label: "再动手",
				text: "拨开堵水的落叶"
			}] : [{
				label: "做法",
				text: "拨开挡水的落叶"
			}, {
				label: "变化",
				text: "水重新流起来"
			}],
			conclusion: advanced ? "先找原因，再解决" : "纸船顺水过弯",
			quizEnabled: true,
			quiz: advanced ? {
				question: "林溪的做法，最值得学的是哪一步？",
				options: ["先找到挡水的原因", "看到船停就直接推船"],
				correct: 0,
				feedback: "林溪先比较水位，找到挡水的落叶，再处理真正的原因。"
			} : {
				question: "哪个顺序把原因和结果说清楚了？",
				options: ["拨开落叶 → 水开始流 → 纸船过弯", "纸船过弯 → 落叶堵住水沟"],
				correct: 0,
				feedback: "先拨开落叶，水才重新流起来，纸船也才能过弯。"
			}
		};
	}
	const reviewDraft = (question) => ({
		explanation: question.explanation,
		hint: question.hint,
		model: question.model
	});
	function classState(ctx, report) {
		const key = `${report.id}:${report.submittedAt || ""}`;
		const old = ctx.state.classroom;
		if (!old || old.reportKey !== key) {
			ctx.state.classroom = {
				reportKey: key,
				complete: false,
				phase: "review",
				reviewIndex: 0,
				topicIndex: 0,
				review: {},
				topics: {}
			};
			ctx.save();
		}
		const state = ctx.state.classroom;
		if (!state.materials) {
			state.materials = structuredClone({
				questions: Object.fromEntries(ctx.lesson.questions.map((question) => [question.id, ctx.author?.reviewApproved?.[question.id] || reviewDraft(question)])),
				topics: Object.fromEntries(ctx.lesson.topics.map((topic) => [topic.id, ctx.author?.approved?.[topic.id] || defaultTopic(ctx.lesson, topic)]))
			});
			ctx.save();
		}
		if (!Object.hasOwn(state.materials, "culture")) {
			state.materials.culture = structuredClone(classroomCulture(ctx.lesson.id, ctx.author));
			ctx.save();
		}
		return state;
	}
	function stageBar(phase, hasCulture, demo) {
		const stages = [["review", "逐题精讲"], ["topics", "考点精讲"]];
		if (hasCulture) stages.push(["culture", "文化常识"]);
		return `<ol class="cl-stage" aria-label="课堂进度">${stages.map(([id, label]) => `<li${phase === id ? " aria-current=\"step\"" : ""}>${demo ? `<a href="#/demo/${id}" data-demo-chapter="${id}">${label}</a>` : label}</li>`).join("<li aria-hidden=\"true\" class=\"cl-stage-arrow\">›</li>")}</ol>`;
	}
	function classHeader(ctx, phase, back = "courses", hasCulture = Boolean(ctx.state.classroom?.materials?.culture)) {
		return header({
			title: ctx.demo ? "AI 精讲体验" : "AI 精讲",
			back: ctx.demo ? "courses" : back,
			middle: esc(ctx.lesson.title),
			right: stageBar(phase, hasCulture, ctx.demo)
		});
	}
	function board(draft) {
		const lines = draft.annotations.map(({ label, text }) => `<div class="cl-evidence-line"><span>${esc(label)}</span><mark>${esc(text)}</mark></div>`).join("");
		return `<div class="cl-board">
    <img class="cl-board-art" src="${esc(teachingImage(draft.image))}" alt="本考点对应的故事关键画面">
    <div class="cl-diagram"><div class="cl-diagram-lines">${lines}</div>
      <div class="cl-diagram-arrow" aria-hidden="true">${nextIcon()}</div><strong class="cl-conclusion">${esc(draft.conclusion)}</strong>
    </div>
  </div>`;
	}
	function presenter(text, controls, actions = "") {
		return `<div class="cl-presenter"><div class="cl-speechbar" aria-live="polite">
    <button type="button" class="cl-speak" data-cl-action="speak" aria-label="听老师讲">${icon("sound", 19)}</button>
    <div data-cl-speech class="cl-speech">${esc(text)}</div>
    ${controls}
  </div>${actions}<div class="cl-teacher">${teacherArt()}</div></div>`;
	}
	function finishText(phase, state, lesson) {
		if (phase === "review") return state.reviewIndex + 1 < lesson.questions.length ? "下一题" : "开始考点精讲";
		if (state.topicIndex + 1 < lesson.topics.length) return "下一个考点";
		return state.materials.culture ? "继续学文化常识" : "完成精讲";
	}
	function selectionText(question, result) {
		const choice = question.options?.find((option) => option.id === result.answer);
		if (choice) {
			const index = question.options.indexOf(choice);
			return `${String.fromCharCode(65 + index)}. ${choice.text}`;
		}
		return result.answer || "这道题暂时没有作答";
	}
	const usesWaterContrast = (question) => question.points?.some(({ id }) => id === "water-before") && question.points.some(({ id }) => id === "water-after");
	function reviewPrompt(question, result, config) {
		if (result.score === result.max) return config.explanation;
		if (usesWaterContrast(question)) {
			const before = result.matched.some(({ id }) => id === "water-before");
			const after = result.matched.some(({ id }) => id === "water-after");
			if (before && !after) return "你找到了前面的线索。落叶后面的水呢？";
			if (after && !before) return "你看到了后面的水很浅。再看落叶前面，水是什么样的？";
		}
		return result.matched.length ? `你已经抓住一部分线索。${config.hint}` : config.hint;
	}
	function reviewSlide(ctx, state, report, index, replay) {
		const question = ctx.lesson.questions[index];
		const result = report.results.find((item) => item.id === question.id) || report.results[index];
		const current = state.review[question.id];
		const config = state.materials.questions[question.id];
		const done = replay || result.score === result.max || ["passed", "model"].includes(current?.outcome);
		const feedback = current?.feedback || (replay ? config.explanation : reviewPrompt(question, result, config));
		const label = replay && index + 1 === ctx.lesson.questions.length ? "继续看考点" : finishText("review", {
			...state,
			reviewIndex: index
		}, ctx.lesson);
		const controls = done ? button(label, "next-review", true) : `<div class="cl-answer-actions">${button("说一说", "speak-answer", true)}${button("写一写", "write-answer")}${button("听示范", "model")}</div>`;
		const image = imageFor(question);
		const steps = createReviewSteps(ctx.lesson, question, result, config, {
			...current,
			feedback
		}, { replay });
		const status = replay ? "replay" : current?.outcome || "initial";
		const lessonBoard = renderTeachingBoard(ctx, state, `review:${question.id}:${status}`, {
			mode: "board",
			title: question.prompt,
			subtitle: `第 ${index + 1} 题 / 共 ${ctx.lesson.questions.length} 题`,
			art: {
				src: image,
				alt: "这道题对应的故事场景"
			},
			steps,
			controls,
			speech: feedback
		}, {
			replay,
			openAtEnd: !replay && Boolean(current)
		});
		const detail = `<div class="cl-review-note"><span>${ctx.demo ? "示例作答" : "你的原答"}</span><p>${esc(selectionText(question, result))}</p>
    <details class="cl-evidence"><summary>看原文</summary><div class="cl-source-text">${evidenceFor(ctx.lesson, question).map((line) => `<p>${esc(line)}</p>`).join("")}</div></details>
  </div>`;
		const composer = done ? "" : `<form class="cl-compose" hidden><label class="sr-only" for="cl-answer">你的回答</label>
    <input id="cl-answer" name="answer" autocomplete="off" maxlength="240" placeholder="说说你找到的线索" required>
    <button class="btn primary" type="submit">发给老师</button></form>`;
		return `${classHeader(ctx, "review", replay ? "report" : "courses")}
    <section class="cl-stage-body cl-dynamic-room" aria-label="逐题精讲" data-cl-review="${esc(state.reportKey + ":" + question.id)}">
      ${detail}${lessonBoard}${composer}
    </section>`;
	}
	function quizContent(draft, turn, image, alt = "随堂题对应的故事场景") {
		const checked = turn.step === "graded";
		return `<div class="cl-quiz">
    ${image ? `<img class="cl-board-art" src="${esc(image)}" alt="${esc(alt)}">` : ""}
    <div class="cl-quiz-body"><h2>${esc(draft.quiz.question)}</h2>
      <div class="cl-choices">${draft.quiz.options.map((option, index) => {
			return `<button type="button" class="cl-choice${checked && index === draft.quiz.correct ? " correct" : checked && index === turn.selected ? " reconsider" : ""}" data-cl-choice="${index}"${checked ? " disabled" : ""}><span>${String.fromCharCode(65 + index)}</span>${esc(option)}${checked && index === draft.quiz.correct ? "<span class=\"cl-choice-check\" aria-label=\"正确答案\">✓</span>" : ""}</button>`;
		}).join("")}</div>
    </div>
  </div>`;
	}
	function topicSlide(ctx, state, index, replay) {
		const topic = ctx.lesson.topics[index];
		const draft = state.materials.topics[topic.id];
		const turn = replay || !draft.quizEnabled ? { step: "board" } : state.topics[topic.id] || { step: "board" };
		const inQuiz = turn.step !== "board";
		const finished = turn.step === "graded";
		const action = replay ? button(finishText("topics", {
			...state,
			topicIndex: index
		}, ctx.lesson).replace("完成精讲", "返回练习报告"), "next-replay-topic", true) : !draft.quizEnabled || finished ? button(finishText("topics", state, ctx.lesson), "next-topic", true) : !inQuiz ? button("试一题", "quiz", true) : "";
		const speech = finished ? `${turn.selected === draft.quiz.correct ? "" : "回到板书里的线索再想一想。"}${draft.quiz.feedback}` : inQuiz ? "看看哪组线索能支持这个判断。" : draft.method;
		const articleArt = teachingImage(draft.image);
		const content = inQuiz ? `<div class="cl-slide-head"><span class="cl-counter">随堂题</span><h1>${esc(topic.title)}</h1></div>
       ${quizContent(draft, turn, articleArt)}${presenter(speech, action)}` : renderTeachingBoard(ctx, state, `topics:${topic.id}`, {
			mode: "map",
			title: topic.title,
			subtitle: `考点 ${index + 1} / ${ctx.lesson.topics.length}`,
			art: {
				src: articleArt,
				alt: "本考点对应的故事场景"
			},
			steps: createTopicSteps(ctx.lesson, topic, draft),
			controls: action
		}, { replay });
		return `${classHeader(ctx, "topics", replay ? "report" : "courses")}
    <section class="cl-stage-body cl-dynamic-room" aria-label="考点精讲">${content}</section>`;
	}
	function cultureSlide(ctx, state, replay) {
		const culture = state.materials.culture;
		const turn = replay ? { step: "board" } : state.culture || { step: "board" };
		const boardAction = replay ? button("返回练习报告", "return-report", true) : culture.quiz ? button("试一题", "culture-quiz", true) : button("完成精讲", "finish-class", true);
		const quiz = culture.quiz;
		const feedback = turn.selected === quiz?.correctIndex ? quiz?.feedback : quiz?.correction || quiz?.feedback;
		const content = turn.step === "board" ? renderTeachingBoard(ctx, state, "culture", {
			mode: "board",
			title: culture.title,
			subtitle: culture.eyebrow || "文化常识",
			steps: createCultureSteps(culture),
			art: {
				...culture.image,
				fit: "contain"
			},
			controls: boardAction
		}, { replay }) : `<div class="cl-slide-head"><span class="cl-counter">随堂题</span><h1>${esc(culture.title)}</h1></div>
    ${quizContent({ quiz: {
			question: quiz.prompt,
			options: quiz.choices,
			correct: quiz.correctIndex
		} }, turn, culture.image?.src, culture.image?.alt)}
    ${presenter(turn.step === "graded" ? feedback : quiz.prompt, turn.step === "graded" ? button("完成精讲", "finish-class", true) : "")}`;
		return `${classHeader(ctx, "culture", replay ? "report" : "courses")}<section class="cl-stage-body cl-dynamic-room cl-culture" aria-label="文化常识">${content}</section>`;
	}
	function emptyClass(ctx) {
		return `${classHeader(ctx, "review")}<section class="cl-empty"><h1>做完练习，再来精讲</h1>
    <p>老师会根据你刚才的作答，一道一道带你看。</p><button class="btn primary" type="button" data-cl-action="start-practice">去做练习</button></section>`;
	}
	function completeClass(ctx) {
		const culture = ctx.state.classroom.materials.culture;
		if (ctx.demo) return `${classHeader(ctx, culture ? "culture" : "topics")}<section class="cl-empty">
    <span class="cl-complete-mark" aria-hidden="true">✓</span><h1>课堂体验已完成</h1>
    <a href="#/courses" class="btn primary">返回课程目录</a></section>`;
		return `${classHeader(ctx, culture ? "culture" : "topics", "report")}<section class="cl-empty"><span class="cl-complete-mark" aria-hidden="true">✓</span>
    <h1>本节 AI 精讲已完成</h1><p>可以在练习报告里回看每道题的讲解。</p>
    <div class="cl-complete-actions">${button("回到练习报告", "return-report", true)}
      ${culture ? "<a href=\"#/class/culture\" class=\"btn\">回看文化常识</a>" : ""}</div></section>`;
	}
	function announce(ctx, text) {
		if (text) ctx.say(text);
	}
	function requestCoach(ctx, question, result, reply, turn, state) {
		if (!ctx.live || !ctx.coach) return;
		ctx.coach({
			kind: "review",
			question: question.prompt,
			answer: reply,
			evidence: evidenceFor(ctx.lesson, question),
			target: result.missing.map((point) => point.label),
			fallback: turn.feedback,
			outcome: turn.outcome,
			originalAnswer: selectionText(question, result)
		}).then((text) => {
			if (!text || state.review[question.id] !== turn) return;
			turn.feedback = text;
			ctx.save();
			const screen = ctx.root.querySelector("[data-cl-review]");
			const content = screen?.querySelector("[data-cl-speech]");
			if (content && screen.dataset.clReview === `${state.reportKey}:${question.id}` && screen.querySelector(".cl-answer-actions, [data-cl-action=\"next-review\"]") && !content.querySelector(".cl-listening")) {
				content.textContent = text;
				announce(ctx, text);
			}
		}).catch(() => {});
	}
	function saveReviewAnswer(ctx, state, question, result, value, forceModel = false) {
		const reply = value.trim();
		if (!reply && !forceModel) return;
		const config = state.materials.questions[question.id];
		const current = state.review[question.id];
		const supplements = current?.replies || [];
		const replies = reply ? [...supplements, reply] : supplements;
		const combined = [question.options ? "" : result.answer, ...replies].filter(Boolean).join("。");
		const assessed = gradeAnswer({ points: question.points }, combined);
		let outcome = "hint";
		let feedback = config.hint;
		if (!forceModel && assessed.score === assessed.max) {
			outcome = "passed";
			feedback = usesWaterContrast(question) ? "两边的水都说到了，答案就完整了。" : "这回把关键线索说清楚了，我们接着看下一题。";
		} else if (forceModel || replies.length >= 2) {
			outcome = "model";
			feedback = config.model;
		}
		const turn = {
			replies,
			reply: reply || current?.reply || "",
			feedback,
			outcome
		};
		state.review[question.id] = turn;
		delete state.boardPositions?.[`review:${question.id}:${outcome}`];
		ctx.save();
		queueBoardPlayback(ctx, state);
		ctx.render();
		requestCoach(ctx, question, result, turn.reply, turn, state);
	}
	function setupReview(ctx, state, report, index, replay) {
		const question = ctx.lesson.questions[index];
		const result = report.results.find((item) => item.id === question.id) || report.results[index];
		const composer = ctx.root.querySelector(".cl-compose");
		let recording = null;
		let listening = false;
		let spoken = "";
		let voiceSettled = false;
		function openComposer(note) {
			const controls = ctx.root.querySelector(".cl-answer-actions");
			if (!composer || !controls?.isConnected) return;
			if (note) ctx.root.querySelector("[data-cl-speech]").textContent = note;
			composer.hidden = false;
			composer.querySelector("input").focus();
		}
		function endVoice() {
			if (voiceSettled || !composer?.isConnected) return;
			voiceSettled = true;
			listening = false;
			if (spoken.trim()) {
				saveReviewAnswer(ctx, state, question, result, spoken);
				return;
			}
			renderVoiceActions(false);
			openComposer("这次没有听清，可以写一写你找到的线索。");
		}
		function renderVoiceActions(active) {
			const controls = ctx.root.querySelector(".cl-answer-actions");
			if (!controls) return;
			const speech = ctx.root.querySelector("[data-cl-speech]");
			controls.innerHTML = active ? button("说完了", "stop-answer", true) : `${button("说一说", "speak-answer", true)}${button("写一写", "write-answer")}${button("听示范", "model")}`;
			if (active && speech) speech.innerHTML = `<span class="cl-listening">${icon("mic", 19)} 正在听 <span class="cl-voice-meter" aria-hidden="true"></span></span>`;
		}
		function startVoice() {
			ctx.stopSpeech();
			voiceSettled = false;
			spoken = "";
			listening = true;
			recording = ctx.listen({
				onResult: (text) => {
					if (typeof text === "string") spoken = text;
				},
				onError: () => {
					if (voiceSettled || !composer?.isConnected) return;
					voiceSettled = true;
					listening = false;
					renderVoiceActions(false);
					openComposer("语音暂时不可用，可以写一写。");
				},
				onEnd: endVoice
			});
			if (!recording) {
				listening = false;
				openComposer("可以写下你找到的线索。");
				return;
			}
			if (!voiceSettled) renderVoiceActions(true);
		}
		composer?.addEventListener("submit", (event) => {
			event.preventDefault();
			saveReviewAnswer(ctx, state, question, result, new FormData(composer).get("answer")?.toString() || "");
		});
		return (action) => {
			if (action === "speak-answer" && !listening) startVoice();
			if (action === "write-answer") openComposer();
			if (action === "stop-answer" && recording) recording.stop();
			if (action === "model") saveReviewAnswer(ctx, state, question, result, "", true);
			if (action !== "next-review") return;
			queueBoardPlayback(ctx, state);
			if (replay) {
				ctx.go(index + 1 < ctx.lesson.questions.length ? `class/${index + 2}` : ctx.lesson.topics.length ? "class/topic-1" : state.materials.culture ? "class/culture" : "report");
				return;
			}
			if (state.reviewIndex + 1 < ctx.lesson.questions.length) state.reviewIndex += 1;
			else if (ctx.lesson.topics.length) state.phase = "topics";
			else finishTopics(state);
			ctx.save();
			ctx.render();
		};
	}
	function finishClass(state) {
		state.complete = true;
		state.phase = "complete";
	}
	function finishTopics(state) {
		if (state.materials.culture) state.phase = "culture";
		else finishClass(state);
	}
	function setupTopic(ctx, state, index, replay) {
		const topic = ctx.lesson.topics[index];
		const draft = state.materials.topics[topic.id];
		const turn = state.topics[topic.id] || { step: "board" };
		return (action, choice) => {
			if (replay) {
				if (action === "next-replay-topic") {
					const next = index + 1 < ctx.lesson.topics.length ? `class/topic-${index + 2}` : state.materials.culture ? "class/culture" : "report";
					if (next !== "report") queueBoardPlayback(ctx, state);
					ctx.go(next);
				}
				return;
			}
			if (action === "quiz" && draft.quizEnabled) {
				ctx.stopSpeech();
				state.topics[topic.id] = { step: "quiz" };
				ctx.save();
				ctx.render();
				announce(ctx, draft.quiz.question);
				return;
			} else if (choice !== void 0 && turn.step === "quiz") {
				state.topics[topic.id] = {
					step: "graded",
					selected: choice
				};
				ctx.save();
				ctx.render();
				announce(ctx, ctx.root.querySelector("[data-cl-speech]")?.textContent);
				return;
			} else if (action === "next-topic") {
				if (index + 1 < ctx.lesson.topics.length) state.topicIndex += 1;
				else finishTopics(state);
				if (!state.complete) queueBoardPlayback(ctx, state);
			} else return;
			ctx.save();
			ctx.render();
		};
	}
	function setupCulture(ctx, state) {
		const quiz = state.materials.culture.quiz;
		return (action, choice) => {
			if (action === "culture-quiz" && quiz) state.culture = { step: "quiz" };
			else if (choice !== void 0 && state.culture?.step === "quiz") state.culture = {
				step: "graded",
				selected: choice
			};
			else if (action === "finish-class") finishClass(state);
			else return;
			ctx.stopSpeech();
			ctx.save();
			ctx.render();
			if (!state.complete) announce(ctx, ctx.root.querySelector("[data-cl-speech]")?.textContent);
		};
	}
	function renderClassroom(ctx) {
		const report = ctx.state.practice?.report;
		let handle = () => {};
		let handleBoard;
		if (!report) ctx.root.innerHTML = emptyClass(ctx);
		else {
			const state = classState(ctx, report);
			const replayQuestion = state.complete && /^\d+$/.test(ctx.parameter ?? "") ? Number(ctx.parameter) - 1 : -1;
			const replayTopic = state.complete && /^topic-\d+$/.test(ctx.parameter ?? "") ? Number(ctx.parameter.split("-")[1]) - 1 : -1;
			if (replayQuestion >= 0 && replayQuestion < ctx.lesson.questions.length) {
				ctx.root.innerHTML = reviewSlide(ctx, state, report, replayQuestion, true);
				handle = setupReview(ctx, state, report, replayQuestion, true);
			} else if (replayTopic >= 0 && replayTopic < ctx.lesson.topics.length) {
				ctx.root.innerHTML = topicSlide(ctx, state, replayTopic, true);
				handle = setupTopic(ctx, state, replayTopic, true);
			} else if (state.complete && ctx.parameter === "culture" && state.materials.culture) ctx.root.innerHTML = cultureSlide(ctx, state, true);
			else if (state.complete) ctx.root.innerHTML = completeClass(ctx);
			else if (state.phase === "culture" && state.materials.culture) {
				ctx.root.innerHTML = cultureSlide(ctx, state, false);
				handle = setupCulture(ctx, state);
			} else if (state.phase === "topics") {
				ctx.root.innerHTML = topicSlide(ctx, state, state.topicIndex, false);
				handle = setupTopic(ctx, state, state.topicIndex, false);
			} else {
				ctx.root.innerHTML = reviewSlide(ctx, state, report, state.reviewIndex, false);
				handle = setupReview(ctx, state, report, state.reviewIndex, false);
			}
			handleBoard = mountTeachingBoard(ctx, state);
		}
		const content = ctx.root.querySelector(".cl-stage-body, .cl-empty");
		if (ctx.demo) {
			const stage = ctx.root.querySelector(".cl-stage");
			stage.addEventListener("click", (event) => {
				const chapter = event.target.closest("[data-demo-chapter]");
				if (!chapter) return;
				event.preventDefault();
				const links = Array.from(stage.querySelectorAll("[data-demo-chapter]"));
				const direction = Math.sign(links.indexOf(chapter) - links.indexOf(stage.querySelector("[aria-current] a")));
				const openChapter = () => {
					if (stage.isConnected) ctx.openDemoChapter(chapter.dataset.demoChapter);
				};
				if (direction && ctx.turnPage) ctx.turnPage(direction, openChapter);
				else openChapter();
			});
		}
		function activate(target, moveFocus = true) {
			if (!target) return;
			if (handleBoard?.(target, { moveFocus })) return;
			const action = target.dataset.clAction;
			if (action === "return-report") ctx.go("report");
			else if (action === "start-practice") ctx.go("practice");
			else if (action === "speak") announce(ctx, ctx.root.querySelector("[data-cl-speech]")?.textContent || "");
			else if (ctx.turnPage && classroomPageActions.includes(action)) ctx.turnPage(1, () => {
				if (content.isConnected) handle(action);
			});
			else handle(action, target.hasAttribute("data-cl-choice") ? Number(target.dataset.clChoice) : void 0);
		}
		function swipeTarget(action) {
			return content.querySelector(`[data-board-action="${action}"]:enabled`) || (action === "next" ? content.querySelector(classroomPageSelector) : null);
		}
		const interactionOpen = () => content.querySelector(".cl-compose:not([hidden]), .cl-listening, .cl-evidence[open]");
		function swipe(action) {
			if (!interactionOpen()) activate(swipeTarget(action), false);
		}
		ctx.bindPages?.(content, {
			previous: swipeTarget("previous") ? () => swipe("previous") : void 0,
			next: swipeTarget("next") ? () => swipe("next") : void 0,
			previewFold: (direction) => direction === 1 && !interactionOpen() && Boolean(swipeTarget("next")?.hasAttribute("data-cl-action"))
		});
		content.addEventListener("click", (event) => {
			activate(event.target.closest("[data-cl-action], [data-cl-choice], [data-board-action], [data-board-step]"));
		});
	}
	function labelInput(label, name, value) {
		return `<label class="au-edit-row"><span>${esc(label)}</span><input maxlength="180" name="${name}" value="${esc(value)}"></label>`;
	}
	function topicEditor(topic, draft, approved, dirty) {
		const status = dirty ? "草稿 · 待确认" : approved ? "已确认" : "待确认";
		return `<form class="au-editor" data-au-topic>
    <div class="au-editor-heading"><h1>${esc(topic.title)}</h1><span class="au-status" data-au-status>${status}</span></div>
    ${labelInput("讲解要点", "method", draft.method)}
    ${authorBoardFields(draft.boardSteps)}
    <div class="au-board-row"><strong>课件板书</strong><div><div data-au-board>${board(draft)}</div>
      <details class="au-annotations"><summary>调整标注</summary><div class="au-marker-fields">
        ${draft.annotations.map(({ label, text }, index) => `<div class="au-marker">${labelInput("标注", `label-${index}`, label)}${labelInput("内容", `text-${index}`, text)}</div>`).join("")}
        ${labelInput("结论", "conclusion", draft.conclusion)}
      </div></details>
    </div></div>
    <div class="au-quiz-row"><label class="au-switch"><span>小随堂题</span><input type="checkbox" name="quiz-enabled" role="switch"${draft.quizEnabled ? " checked" : ""}></label>
      <fieldset class="au-quiz-fields"${draft.quizEnabled ? "" : " disabled"}>
        <legend class="sr-only">小随堂题</legend>
        <label class="sr-only" for="au-question">随堂题题干</label><input id="au-question" maxlength="150" name="quiz-question" value="${esc(draft.quiz.question)}">
        <div class="au-options">
          ${draft.quiz.options.map((option, index) => `<div class="au-option"><input aria-label="将 ${String.fromCharCode(65 + index)} 设为正确答案" type="radio" name="quiz-correct" value="${index}"${draft.quiz.correct === index ? " checked" : ""}><span>${String.fromCharCode(65 + index)}.</span><input name="quiz-option-${index}" aria-label="选项 ${String.fromCharCode(65 + index)}" maxlength="120" value="${esc(option)}"></div>`).join("")}
        </div>
        <details class="au-annotations"><summary>调整即时讲解</summary>${labelInput("讲解", "quiz-feedback", draft.quiz.feedback)}</details>
      </fieldset>
    </div>
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview">预览课堂</button><button class="btn primary" type="submit">确认本考点</button></div>
  </form>`;
	}
	function reviewEditor(question, draft, status, index) {
		return `<form class="au-editor" data-au-review><div class="au-editor-heading"><span class="cl-counter">第 ${index + 1} 题</span><h1>${esc(question.prompt)}</h1><span class="au-status" data-au-status>${esc(status)}</span></div>
    ${labelInput("讲解要点", "explanation", draft.explanation)}${labelInput("追问提示", "hint", draft.hint)}${labelInput("老师示范", "model", draft.model)}
    ${authorBoardFields(draft.boardSteps)}
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview">预览课堂</button><button class="btn primary" type="submit">确认本题</button></div>
  </form>`;
	}
	function authorState(ctx) {
		const store = ctx.author;
		store.drafts ||= {};
		store.approved ||= {};
		store.reviewDrafts ||= {};
		store.reviewApproved ||= {};
		return store;
	}
	function sameDraft(left, right) {
		return JSON.stringify(left) === JSON.stringify(right);
	}
	function readTopic(form, fallback) {
		const string = (name, old) => form.elements.namedItem(name)?.value.trim() || old;
		return {
			method: string("method", fallback.method),
			boardSteps: readAuthorBoard(form, fallback),
			image: fallback.image,
			annotations: fallback.annotations.map(({ label, text }, index) => ({
				label: string(`label-${index}`, label),
				text: string(`text-${index}`, text)
			})),
			conclusion: string("conclusion", fallback.conclusion),
			quizEnabled: form.elements.namedItem("quiz-enabled").checked,
			quiz: {
				question: string("quiz-question", fallback.quiz.question),
				options: fallback.quiz.options.map((option, index) => string(`quiz-option-${index}`, option)),
				correct: Number(form.elements.namedItem("quiz-correct").value),
				feedback: string("quiz-feedback", fallback.quiz.feedback)
			}
		};
	}
	function readReview(form, fallback) {
		const fields = [
			"explanation",
			"hint",
			"model"
		].map((key) => [key, form.elements.namedItem(key).value.trim() || fallback[key]]);
		return {
			...Object.fromEntries(fields),
			boardSteps: readAuthorBoard(form, fallback)
		};
	}
	function materialBody(lesson, name) {
		if (name === "text") return lesson.paragraphs.map((p) => `<p>${esc(p.text)}</p>`).join("");
		if (name === "topics") return `<ul>${lesson.topics.map((topic) => `<li>${esc(topic.title)}</li>`).join("")}</ul>`;
		return `<ol>${lesson.questions.map((q) => `<li><strong>${esc(q.prompt)}</strong>${name === "explanations" ? `<p>${esc(q.explanation)}</p>` : ""}</li>`).join("")}</ol>`;
	}
	function materialBar(lesson) {
		return `<div class="au-materials"><strong>本课素材</strong>
    <button type="button" data-au-material="text">课文原文</button>
    <button type="button" data-au-material="questions">练习 ${lesson.questions.length} 题</button>
    <button type="button" data-au-material="explanations">教研解析</button>
    <button type="button" data-au-material="topics">考点 ${lesson.topics.length} 个</button>
  </div>`;
	}
	function authorNav(ctx, selection) {
		const { lesson } = ctx;
		const { type, id } = selection;
		return `<nav class="au-nav" aria-label="课堂顺序"><h2>课堂顺序</h2>
    <button type="button" class="au-nav-head" data-au-select="review:${esc(lesson.questions[0].id)}"><span>1</span>逐题精讲<small>${lesson.questions.length} 题</small></button>
    ${type === "review" ? lesson.questions.map((question, index) => `<button type="button" data-au-select="review:${esc(question.id)}"${question.id === id ? " aria-current=\"page\"" : ""}>第 ${index + 1} 题　${esc(question.prompt)}</button>`).join("") : ""}
    <button type="button" class="au-nav-head" data-au-select="topics:${esc(lesson.topics[0].id)}"><span>2</span>考点精讲<small>${lesson.topics.length} 个</small></button>
    ${lesson.topics.map((topic) => `<button type="button" data-au-select="topics:${esc(topic.id)}"${type === "topics" && topic.id === id ? " aria-current=\"page\"" : ""}>${esc(topic.title)}</button>`).join("")}
    ${authorCultureNav(ctx, selection)}
  </nav>`;
	}
	function authorDialog(ctx, title, content) {
		const dialog = ctx.root.querySelector(".au-dialog");
		const dialogContent = dialog.querySelector("[data-au-dialog-content]");
		dialog.querySelector("h2").textContent = title;
		dialogContent.innerHTML = content;
		dialog.showModal();
		return dialogContent;
	}
	function selectAuthor(lesson, store) {
		if (store.selection?.type === "culture") return store.selection;
		if (store.selection?.type === "review" && lesson.questions.some(({ id }) => id === store.selection.id)) return store.selection;
		if (store.selection?.type === "topics" && lesson.topics.some(({ id }) => id === store.selection.id)) return store.selection;
		return {
			type: "topics",
			id: lesson.topics[0].id
		};
	}
	async function draftLesson(ctx, store) {
		for (const item of ctx.lesson.topics) store.drafts[item.id] ||= structuredClone(store.approved[item.id] || defaultTopic(ctx.lesson, item));
		for (const item of ctx.lesson.questions) store.reviewDrafts[item.id] ||= structuredClone(store.reviewApproved[item.id] || reviewDraft(item));
		const selection = selectAuthor(ctx.lesson, store);
		const item = ctx.lesson.topics.find(({ id }) => selection.type === "topics" && id === selection.id);
		ctx.saveAuthor();
		ctx.render();
		if (!item || !ctx.live || !ctx.coach) return;
		const draft = store.drafts[item.id];
		const oldText = draft.method;
		const text = await ctx.coach({
			kind: "topics",
			outcome: "explain",
			question: item.question,
			evidence: ctx.lesson.paragraphs.map((paragraph) => paragraph.text),
			target: item.points.map((point) => point.label),
			answer: "",
			fallback: oldText
		}).catch(() => null);
		if (text && store.drafts[item.id] === draft && draft.method === oldText) {
			draft.method = text;
			ctx.saveAuthor();
			if (ctx.root.querySelector(".au-workspace")?.dataset.auLesson === ctx.lesson.id && store.selection?.id === item.id) {
				const input = ctx.root.querySelector("[name=\"method\"]");
				if (input && input.value === oldText && document.activeElement !== input) input.value = text;
			}
		}
	}
	function previewAuthorSteps(ctx, options) {
		const preview = authorDialog(ctx, "课堂预览", "");
		let index = 0;
		const paint = () => {
			preview.innerHTML = renderClassroomBoard({
				...options,
				index,
				unlockedIndex: options.steps.length - 1
			});
		};
		paint();
		preview.onclick = (event) => {
			const target = event.target.closest("[data-board-action], [data-board-step]");
			if (!target) return;
			if (target.dataset.boardAction === "play") {
				announce(ctx, options.steps[index].narration || options.steps[index].body);
				return;
			}
			ctx.stopSpeech();
			index = target.hasAttribute("data-board-step") ? Number(target.dataset.boardStep) : index + (target.dataset.boardAction === "next" ? 1 : -1);
			paint();
		};
		preview.closest("dialog").onclose = () => {
			preview.onclick = null;
			ctx.stopSpeech();
		};
		return preview;
	}
	function renderAuthor(ctx) {
		const store = authorState(ctx);
		const selection = ctx.parameter === "culture" ? {
			type: "culture",
			id: "extension"
		} : selectAuthor(ctx.lesson, store);
		store.selection = selection;
		const isReview = selection.type === "review";
		const isCulture = selection.type === "culture";
		const text = isReview ? ctx.lesson.questions.find(({ id }) => id === selection.id) : ctx.lesson.topics.find(({ id }) => id === selection.id);
		const draftMap = isReview ? store.reviewDrafts : store.drafts;
		const approvedMap = isReview ? store.reviewApproved : store.approved;
		const cultureExample = () => defaultCultureDraft(getCultureLesson(ctx.lesson.id));
		const approved = isCulture ? store.cultureApproved : approvedMap[text.id];
		const localDraft = isCulture ? store.cultureDraft : draftMap[text.id];
		const draft = localDraft || approved || (isCulture ? cultureExample() : isReview ? reviewDraft(text) : defaultTopic(ctx.lesson, text));
		const dirty = Boolean(localDraft) && !sameDraft(draft, approved);
		const editor = isCulture ? cultureEditor(draft, {
			approved,
			dirty
		}) : isReview ? reviewEditor(text, draft, dirty ? "草稿 · 待确认" : approved ? "已确认" : "待确认", ctx.lesson.questions.indexOf(text)) : topicEditor(text, draft, approved, dirty);
		ctx.root.innerHTML = `${header({
			title: "教研配置",
			back: "courses",
			middle: esc(ctx.lesson.title),
			right: "<button type=\"button\" class=\"btn primary\" data-au-action=\"draft\">AI 起草本课</button>"
		})}
    <section class="au-workspace" aria-label="教研配置" data-au-lesson="${esc(ctx.lesson.id)}">
      ${materialBar(ctx.lesson)}
      <div class="au-work-grid">${authorNav(ctx, selection)}${editor}</div>
    </section>
    <dialog class="au-dialog"><div class="au-dialog-head"><h2></h2><form method="dialog"><button type="submit" class="btn">关闭</button></form></div><div data-au-dialog-content></div></dialog>`;
		const form = ctx.root.querySelector(".au-editor");
		const main = ctx.root.querySelector(".au-workspace");
		const getDraft = () => isCulture ? readCulture(form, draft) : isReview ? readReview(form, draft) : readTopic(form, draft);
		const setDraft = (edited) => {
			if (isCulture) store.cultureDraft = edited;
			else draftMap[text.id] = edited;
		};
		const preserveDraft = () => {
			const edited = getDraft();
			if (!sameDraft(edited, isCulture ? store.cultureDraft || draft : draftMap[text.id] || draft)) {
				setDraft(edited);
				const status = form.querySelector("[data-au-status]");
				status.textContent = sameDraft(edited, approved) ? "已确认" : "草稿 · 待确认";
				const visual = form.querySelector("[data-au-board]");
				if (visual) visual.innerHTML = board(edited);
				ctx.saveAuthor();
			}
			return edited;
		};
		const suggestedSteps = () => {
			const config = {
				...getDraft(),
				boardSteps: void 0
			};
			return isReview ? createReviewSteps(ctx.lesson, text, null, config) : createTopicSteps(ctx.lesson, text, config);
		};
		if (isCulture) bindCulture(form, {
			getDefaults: cultureExample,
			onChange: preserveDraft
		});
		else bindAuthorBoard(form, {
			getDefaults: suggestedSteps,
			onChange: preserveDraft
		});
		form.addEventListener("change", (event) => {
			if (!isReview && !isCulture && event.target.name === "quiz-enabled") form.querySelector(".au-quiz-fields").disabled = !event.target.checked;
			preserveDraft();
		});
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			const edited = getDraft();
			if (isCulture) store.cultureApproved = structuredClone(edited);
			else approvedMap[text.id] = structuredClone(edited);
			setDraft(structuredClone(edited));
			ctx.saveAuthor();
			ctx.render();
		});
		main.addEventListener("click", (event) => {
			const target = event.target.closest("[data-au-select], [data-au-action], [data-au-material]");
			if (!target) return;
			if (target.dataset.auSelect) {
				preserveDraft();
				const [type, id] = target.dataset.auSelect.split(":");
				store.selection = {
					type,
					id
				};
				ctx.saveAuthor();
				if (ctx.parameter === "culture" && type !== "culture") ctx.go("author");
				else ctx.render();
			} else if (target.dataset.auMaterial) authorDialog(ctx, target.textContent, materialBody(ctx.lesson, target.dataset.auMaterial));
			else if (target.dataset.auAction === "preview") {
				if (!form.reportValidity()) return;
				const edited = preserveDraft();
				if (isCulture) {
					if (!edited.steps.length) {
						form.querySelector("[data-aux-action=\"add\"]").click();
						return;
					}
					previewAuthorSteps(ctx, {
						title: edited.title,
						subtitle: edited.eyebrow,
						steps: createCultureSteps(edited),
						art: {
							...edited.image,
							fit: "contain"
						}
					});
					return;
				}
				previewAuthorSteps(ctx, isReview ? {
					title: text.prompt,
					steps: createReviewSteps(ctx.lesson, text, null, edited),
					art: { src: imageFor(text) }
				} : {
					mode: "map",
					title: text.title,
					steps: createTopicSteps(ctx.lesson, text, edited),
					art: { src: teachingImage(edited.image) }
				});
			}
		});
		ctx.root.querySelector("[data-au-action=\"draft\"]").addEventListener("click", () => {
			preserveDraft();
			draftLesson(ctx, store);
		});
	}
	//#endregion
	//#region outputs/dadu-reading/page-curl.mjs
	const samples = Array.from({ length: 9 }, (_, index) => index / 8);
	const foldDuration = 385;
	const frameCount = 24;
	const pct = (value) => `${(value * 100).toFixed(2)}%`;
	function outline(points) {
		return `polygon(${points.map(([x, y]) => `${pct(x)} ${pct(y)}`).join(", ")})`;
	}
	function curlFrame(progress, direction, width, height) {
		const p = Math.max(0, Math.min(1, progress));
		const lift = Math.sin(Math.PI * p) ** .68;
		const aspect = Math.min(.81, height / width);
		const tilt = aspect * .43 * lift;
		const cornerLead = p < .37 ? aspect * .1 * Math.sin(Math.PI * p / .37) : 0;
		const band = Math.min(56 / width, .085, aspect * .14) * lift;
		const axis = 1 - 1.06 * p;
		const point = (x, y) => [direction < 0 ? 1 - x : x, y];
		const frontX = (y) => axis + tilt * (.94 - 1.85 * y) + cornerLead * (1 - y) - band * .39 * Math.sin(Math.PI * y);
		const edge = samples.map((y) => point(frontX(y), y));
		const back = samples.map((y) => point(frontX(y) - band * (.35 + .65 * Math.sin(Math.PI * y)), y));
		const backEdge = samples.map((y) => point(frontX(y) + band * .045, y)).reverse();
		const normal = Math.atan(tilt * 1.85 * width / height);
		const angle = 90 + normal * 180 / Math.PI;
		const projection = Math.cos(normal) * width + Math.sin(normal) * height;
		const stopAt = .5 + (frontX(.5) - .5) * Math.cos(normal) * width / projection;
		return {
			front: outline([
				point(0, 0),
				...edge,
				point(0, 1)
			]),
			back: outline([...back, ...backEdge]),
			angle: `${(direction < 0 ? 360 - angle : angle).toFixed(2)}deg`,
			ribbon: pct(band * Math.cos(normal) * width / projection),
			stopAt: pct(stopAt)
		};
	}
	function positionSurface(className, area, isDark, host = document.body) {
		const surface = document.createElement("div");
		surface.className = className;
		surface.setAttribute("aria-hidden", "true");
		surface.style.setProperty("--curl-left", `${area.left}px`);
		surface.style.setProperty("--curl-top", `${area.top}px`);
		surface.style.setProperty("--curl-width", `${area.width}px`);
		surface.style.setProperty("--curl-height", `${area.height}px`);
		if (isDark) surface.dataset.dark = "";
		host.append(surface);
		return surface;
	}
	function foldProperties(frame) {
		return {
			clipPath: frame.back,
			"--curl-angle": frame.angle,
			"--curl-stop": frame.stopAt,
			"--curl-ribbon": frame.ribbon
		};
	}
	function makeCurlPreview(element) {
		const host = element.closest("#app") || element;
		const area = host.getBoundingClientRect();
		const isDark = element.matches(".rd-player, .rd-paragraph") || Boolean(element.querySelector(".cb-board"));
		host.querySelector(".page-curl-preview")?.remove();
		const paper = positionSurface("page-curl-preview", area, isDark, host);
		let progress = 0;
		let direction = 1;
		return {
			update(dx, side) {
				progress = Math.min(.125, Math.abs(dx) / area.width * .52);
				direction = side;
				const frame = curlFrame(progress, direction, area.width, area.height);
				paper.style.clipPath = frame.back;
				paper.style.setProperty("--curl-angle", frame.angle);
				paper.style.setProperty("--curl-stop", frame.stopAt);
				paper.style.setProperty("--curl-ribbon", frame.ribbon);
			},
			get progress() {
				return progress;
			},
			retract() {
				if (!paper.animate || !progress) {
					paper.remove();
					return;
				}
				const frames = [
					progress,
					progress / 2,
					0
				].map((p) => foldProperties(curlFrame(p, direction, area.width, area.height)));
				const cleanup = () => paper.remove();
				paper.animate(frames, {
					duration: 130,
					easing: "ease-out",
					fill: "both"
				}).finished.then(cleanup, cleanup);
			},
			remove() {
				paper.remove();
			}
		};
	}
	function mountSheetFold(root) {
		const area = root.getBoundingClientRect();
		const isDark = Boolean(root.querySelector(".cb-board, .rd-player, .rd-paragraph"));
		const marker = positionSurface("page-curl-marker", area, isDark);
		if (isDark) document.documentElement.dataset.pageCurlTone = "dark";
		const animations = [];
		return {
			animate(direction, initialProgress = 0) {
				const front = [];
				const back = [];
				for (let index = 0; index <= frameCount; index += 1) {
					const frame = curlFrame(initialProgress + (1 - initialProgress) * index / frameCount, direction, area.width, area.height);
					front.push({ clipPath: frame.front });
					back.push(foldProperties(frame));
				}
				const play = (keyframes, pseudoElement, id) => {
					const animation = document.documentElement.animate(keyframes, {
						pseudoElement,
						duration: foldDuration,
						easing: "cubic-bezier(.38, .12, .28, 1)",
						fill: "both"
					});
					animation.id = id;
					animations.push(animation);
				};
				play(front, "::view-transition-old(dadu-sheet)", "dadu-paper-front");
				play(back, "::view-transition-new(dadu-fold)", "dadu-paper-fold");
			},
			remove() {
				marker.remove();
				animations.forEach((animation) => animation.cancel());
				delete document.documentElement.dataset.pageCurlTone;
			}
		};
	}
	//#endregion
	//#region outputs/dadu-reading/page-turn.mjs
	const interactive = "a, button, input, select, textarea, summary, [contenteditable], [data-no-page-swipe], video[controls]";
	const motionQuery = "(prefers-reduced-motion: reduce)";
	let releasedCurl;
	function pageSwipeDirection(dx, dy, width) {
		const required = Math.min(100, Math.max(52, width * .115));
		if (Math.abs(dx) < required || Math.abs(dx) < Math.abs(dy) * 1.35) return 0;
		return dx < 0 ? 1 : -1;
	}
	function bindPages(element, { previous, next, previewFold = () => true }) {
		if (!element || !previous && !next) return;
		element.dataset.pageSwipe = "";
		let gesture;
		let preview;
		let suppressClick = false;
		function clear(retract = false) {
			gesture = void 0;
			if (retract) preview?.retract();
			else preview?.remove();
			preview = void 0;
			element.classList.remove("page-is-dragging");
		}
		element.addEventListener("pointerdown", (event) => {
			if (!event.isPrimary || event.button !== 0) return;
			suppressClick = false;
			releasedCurl = void 0;
			if (document.fullscreenElement || document.webkitFullscreenElement || document.querySelector("dialog[open]") || event.target.closest(interactive)) return;
			if (event.target.closest("video")?.webkitDisplayingFullscreen) return;
			gesture = {
				id: event.pointerId,
				x: event.clientX,
				y: event.clientY,
				width: element.clientWidth
			};
		});
		element.addEventListener("pointermove", (event) => {
			if (!gesture || event.pointerId !== gesture.id) return;
			const dx = event.clientX - gesture.x;
			const dy = event.clientY - gesture.y;
			if (!gesture.horizontal) {
				if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.1) {
					clear();
					return;
				}
				if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
				gesture.horizontal = true;
				try {
					element.setPointerCapture(event.pointerId);
				} catch {}
			}
			if (event.cancelable) event.preventDefault();
			element.classList.add("page-is-dragging");
			const direction = dx < 0 ? 1 : -1;
			if ((dx < 0 ? next : previous) && previewFold(direction) && !matchMedia(motionQuery).matches) {
				preview ||= makeCurlPreview(element);
				preview.update(dx, direction);
			} else if (preview) {
				preview.remove();
				preview = void 0;
			}
		});
		element.addEventListener("pointerup", (event) => {
			if (!gesture || event.pointerId !== gesture.id) return;
			const direction = gesture.horizontal ? pageSwipeDirection(event.clientX - gesture.x, event.clientY - gesture.y, gesture.width) : 0;
			suppressClick = gesture.horizontal;
			const action = direction > 0 ? next : direction < 0 ? previous : void 0;
			if (action && preview) releasedCurl = {
				direction,
				progress: preview.progress,
				time: performance.now()
			};
			clear(!action);
			action?.();
		});
		element.addEventListener("pointercancel", (event) => {
			if (gesture?.id === event.pointerId) clear();
		});
		element.addEventListener("lostpointercapture", (event) => {
			if (event.target === element && gesture?.id === event.pointerId) clear();
		});
		element.addEventListener("dragstart", (event) => {
			if (gesture) event.preventDefault();
		});
		element.addEventListener("click", (event) => {
			if (!suppressClick || event.detail === 0) return;
			suppressClick = false;
			event.preventDefault();
			event.stopImmediatePropagation();
		}, true);
	}
	function createPageTurns(root) {
		let active;
		let updating = false;
		let afterHash;
		function turnPage(direction, change) {
			const pending = releasedCurl;
			releasedCurl = void 0;
			const initialProgress = pending?.direction === direction && performance.now() - pending.time < 200 ? pending.progress : 0;
			if (updating || document.visibilityState === "hidden" || matchMedia(motionQuery).matches) return change();
			if (active) {
				active.cancelled = true;
				active.transition.skipTransition();
				active.unlock();
				return change();
			}
			if (typeof document.startViewTransition !== "function" || !globalThis.KeyframeEffect || !("pseudoElement" in KeyframeEffect.prototype)) return change();
			const fold = mountSheetFold(root);
			document.documentElement.dataset.pageTurn = direction < 0 ? "previous" : "next";
			const fields = Array.from(root.querySelectorAll("textarea:not([readonly]), input:not([type]):not([readonly]), input[type=\"text\"]:not([readonly])"));
			fields.forEach((field) => {
				field.readOnly = true;
			});
			const turn = {
				cancelled: false,
				transition: null,
				unlock: () => fields.forEach((field) => {
					field.readOnly = false;
				})
			};
			const transition = document.startViewTransition(async () => {
				if (turn.cancelled) return;
				updating = true;
				try {
					const hash = location.hash;
					change();
					if (location.hash !== hash) {
						await new Promise((resolve) => {
							const timeout = setTimeout(resolve, 180);
							afterHash = () => {
								clearTimeout(timeout);
								resolve();
							};
						});
						afterHash = void 0;
					}
				} finally {
					turn.unlock();
					updating = false;
				}
			});
			turn.transition = transition;
			active = turn;
			const finish = () => {
				fold.remove();
				turn.unlock();
				if (active !== turn) return;
				active = void 0;
				delete document.documentElement.dataset.pageTurn;
			};
			transition.finished.then(finish, finish);
			transition.ready.then(() => {
				if (active === turn && !turn.cancelled) fold.animate(direction, initialProgress);
			}, () => {});
		}
		function updateAfterHash(direction, change) {
			if (updating) try {
				change();
			} finally {
				afterHash?.();
			}
			else if (direction) turnPage(direction, change);
			else change();
		}
		return {
			turnPage,
			updateAfterHash
		};
	}
	//#endregion
	//#region outputs/dadu-reading/doubao-offline-audio.mjs
	const offlineClassroomAudio = /* @__PURE__ */ new Map([
		["先看看这道题。纸船是从哪里开始漂的？留意「从哪里」这几个字。", "media/doubao-class-demo-01.mp3"],
		["在第 1 段找这句话。花园边的小水沟。", "media/doubao-class-demo-02.mp3"],
		["第一段交代水沟的位置，也写了纸船的出发点。完整说一遍：纸船从花园边的小水沟开始漂。", "media/doubao-class-demo-03.mp3"],
		["刚才的第 1 题、第 2 题、第 3 题、第 5 题，都用到了这个办法。比较落叶前后两处水位", "media/doubao-class-demo-04.mp3"],
		["先看落叶前面：水越积越高。", "media/doubao-class-demo-05.mp3"],
		["再看落叶后面：只剩一层浅水。想想，这两处放在一起说明了什么？", "media/doubao-class-demo-06.mp3"],
		["把刚才的线索合起来：水流受阻。「落叶前的水越积越高」和「落叶后只剩一层浅水」写的是落叶两侧的不同景象。", "media/doubao-class-demo-07.mp3"],
		["林溪用一张纸折出了小船。一张纸又是怎么来的呢？我们到安徽泾县，看看传统宣纸是怎么做的。先看图的左下角。那些弯弯的是青檀树的树皮，旁边一捆是稻草。这些材料经过处理，里面的纤维可以用来做纸。", "media/doubao-class-demo-08.mp3"],
		["看中间那张竹帘。工匠把处理过的原料做成纸浆，用竹帘从浆水里捞出薄薄的一层。水从帘缝漏下去，纤维留在帘上，成了一张湿纸。这个动作叫捞纸。湿纸还要经过压水和干燥等工序。", "media/doubao-class-demo-09.mp3"],
		["看右下角，做好的宣纸已经叠起来了，旁边放着毛笔。林溪那张纸可以折船，而这种传统的宣纸，会吸收笔里的墨，常用来写毛笔字和画水墨画。你在哪里见过毛笔字呢？", "media/doubao-class-demo-10.mp3"],
		["从浆水里抬起竹帘后，什么留在帘上形成了湿纸？", "media/doubao-class-demo-11.mp3"],
		["你看懂了捞纸的关键。水漏下去，留在帘上的纤维形成了一张湿纸。", "media/doubao-class-demo-12.mp3"],
		["再看看竹帘上的薄薄一层。水从帘缝漏下去，纤维留在帘上，形成湿纸。", "media/doubao-class-demo-13.mp3"]
	]);
	//#endregion
	//#region outputs/dadu-reading/app.mjs
	const app = document.querySelector("#app");
	const pageTurns = createPageTurns(app);
	const localFile = location.protocol === "file:";
	const staticPreview = document.documentElement.dataset.preview === "static";
	const offline = localFile || staticPreview;
	const prefix = "dadu-reading/v2/";
	const day = new Intl.DateTimeFormat("sv-SE", {
		timeZone: "Asia/Shanghai",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(/* @__PURE__ */ new Date());
	const memory = /* @__PURE__ */ new Map();
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	const routes = /* @__PURE__ */ new Set([
		"home",
		"courses",
		"watch",
		"practice",
		"check",
		"report",
		"class",
		"demo",
		"author",
		"teacher"
	]);
	const learningPages = [
		"home",
		"courses",
		"watch",
		"practice",
		"check",
		"report",
		"class"
	];
	const demoCourse = packageFor(3).courses[0];
	let grade = Number(read("grade") ?? legacyRead("grade") ?? 3);
	if (!Number.isInteger(grade) || grade < 1 || grade > 6) grade = 3;
	let pack;
	let course;
	let state;
	let author;
	let route;
	let parameter;
	let activeVoice;
	let activeSpeech;
	let live = false;
	let storageFailure = false;
	let demoState;
	function read(key) {
		if (memory.has(key)) return memory.get(key);
		try {
			return JSON.parse(localStorage.getItem(prefix + key) ?? "null");
		} catch {
			return null;
		}
	}
	function legacyRead(key) {
		try {
			return JSON.parse(localStorage.getItem("dadu-reading/v1/" + key) ?? "null");
		} catch {
			return null;
		}
	}
	function write(key, value) {
		memory.set(key, value);
		try {
			localStorage.setItem(prefix + key, JSON.stringify(value));
		} catch {
			storageFailure = true;
		}
	}
	function stateKey(item = course) {
		return "progress/" + pack.id + "/" + item.id;
	}
	function authorKey() {
		return "author/" + course.id + "/" + course.lesson.version;
	}
	function baseState(item) {
		return {
			version: item.lesson.version,
			watch: {},
			practice: {
				index: 0,
				answers: {},
				report: null
			},
			classroom: { complete: false }
		};
	}
	function migrateLegacy(item) {
		const old = legacyRead("grade-" + grade);
		const next = baseState(item);
		if (old?.lessonId !== item.id) return next;
		const previous = restoreSession(old, item.lesson, day);
		const rawPhase = previous.phase;
		if (rawPhase === "video" && previous.videoTime === 0) return next;
		const followed = !["video", "narration"].includes(rawPhase);
		next.watch = {
			tab: rawPhase === "narration" ? "follow" : rawPhase === "replay" ? "paragraph" : "video",
			videoTime: previous.videoTime,
			videoDone: rawPhase !== "video",
			followDone: followed,
			paragraphDone: followed && rawPhase !== "replay",
			paragraphIndex: previous.nodeIndex
		};
		next.practice = {
			index: previous.questionIndex,
			answers: previous.answers,
			report: previous.report
		};
		if (previous.report && [
			"review",
			"topics",
			"extension",
			"complete"
		].includes(rawPhase)) next.classroom = {
			reportKey: previous.report.id + ":" + previous.report.submittedAt,
			complete: rawPhase === "complete",
			phase: rawPhase === "extension" ? "topics" : rawPhase,
			reviewIndex: previous.reviewIndex,
			topicIndex: previous.topicIndex,
			review: {},
			topics: {}
		};
		return next;
	}
	function progressFor(item) {
		const saved = read(stateKey(item));
		return saved?.version === item.lesson.version ? {
			...baseState(item),
			...saved
		} : migrateLegacy(item);
	}
	function loadCourse(item) {
		course = item;
		state = progressFor(item);
		author = read(authorKey()) ?? {};
	}
	function loadPack() {
		pack = packageFor(grade);
		const saved = read("course/" + pack.id);
		loadCourse(pack.courses.find((item) => item.id === saved) ?? pack.courses[0]);
	}
	function save() {
		write(stateKey(), state);
	}
	function parseRoute() {
		const [name, param] = location.hash.replace(/^#\/?/u, "").split("/");
		return {
			route: routes.has(name) ? name : name === "learn" ? "watch" : "courses",
			parameter: param
		};
	}
	function go(path) {
		const hash = "#/" + path;
		if (location.hash === hash) render();
		else location.hash = hash;
	}
	function moduleStatus(item, progress) {
		const { watch, practice, classroom } = progress;
		if (item.route === "watch") {
			const done = Boolean(watch.videoDone && watch.followDone && watch.paragraphDone);
			const started = Boolean(watch.videoTime || watch.videoDone || watch.followDone || watch.paragraphDone || watch.sentenceIndex);
			return {
				done,
				started,
				label: done ? "已完成" : started ? "学习中" : "待观看",
				target: "watch"
			};
		}
		if (item.route === "practice") {
			const count = course.lesson.questions.filter((q) => typeof practice.answers?.[q.id] === "string" && practice.answers[q.id].trim()).length;
			const done = Boolean(practice.report);
			return {
				done,
				started: count > 0,
				label: done ? "已交卷" : count ? "已答 " + count + "/" + course.lesson.questions.length + " 题" : "待作答",
				target: done ? "report" : "practice"
			};
		}
		return {
			done: Boolean(classroom.complete),
			started: Boolean(classroom.reviewIndex || classroom.topicIndex || classroom.phase),
			label: classroom.complete ? "已完成" : !practice.report ? "待交卷" : classroom.phase ? "学习中" : "待学习",
			target: classroom.complete ? "report" : "class"
		};
	}
	function courseBadge(item) {
		const { watch, practice, classroom } = item.id === course.id ? state : progressFor(item);
		if (classroom.complete || practice.report && item.items.length === 1) return "<span class=\"catalog-done\" aria-label=\"已完成\">" + icon("check", 18) + "</span>";
		if (watch.videoTime || watch.videoDone || watch.followDone || Object.values(practice.answers ?? {}).some(Boolean)) return "<span class=\"lesson-badge\">学习中</span>";
		return "";
	}
	function courseList() {
		const lessonIndex = pack.courses.indexOf(course);
		const rows = course.items.map((item) => ({
			...item,
			...moduleStatus(item, state)
		}));
		const active = rows.findLast((item) => !item.done && (item.started || item.route === "class" && state.practice.report)) ?? rows.find((item) => !item.done) ?? rows.at(-1);
		const action = active?.done ? "查看练习报告" : active?.route === "watch" ? active.started ? "继续看视频" : "开始看视频" : active?.route === "practice" ? active.started ? "继续做练习" : "开始应试模拟" : active?.started ? "继续 AI 精讲" : "进入 AI 精讲";
		const sidebar = pack.courses.map((item, index) => "<button type=\"button\" class=\"lesson-row" + (item.id === course.id ? " selected" : "") + "\" data-course=\"" + esc(item.id) + "\"" + (item.id === course.id ? " aria-current=\"page\"" : "") + "><span class=\"lesson-number\">第 " + (index + 1) + " 课</span><strong>" + esc(item.title) + "</strong>" + courseBadge(item) + "</button>").join("");
		const controls = "<label class=\"sr-only\" for=\"package-select\">当前课包</label><div class=\"package-control\"><select id=\"package-select\">" + Array.from({ length: 6 }, (_, index) => "<option value=\"" + (index + 1) + "\"" + (grade === index + 1 ? " selected" : "") + ">" + esc(packageFor(index + 1).name) + "</option>").join("") + "</select>" + icon("caret", 16) + "</div>";
		app.innerHTML = "<main class=\"catalog-screen\">" + header({
			title: "大阅读",
			back: "home",
			middle: controls,
			right: course.items.some((item) => item.route === "class") ? "<a class=\"catalog-author\" href=\"#/author\">" + icon("pen", 17) + "教研配置</a>" : ""
		}) + "<div class=\"catalog-body\"><section class=\"catalog-index\" aria-label=\"当前课包的课节\"><h2>" + icon("book", 22) + "课程目录</h2><div class=\"catalog-lessons\">" + sidebar + "</div></section><section class=\"catalog-detail\"><div class=\"catalog-hero\"><div><h1>" + esc(course.title) + "</h1><div class=\"catalog-folio\" aria-label=\"课节翻页\"><button type=\"button\" data-lesson-turn=\"-1\" aria-label=\"上一课\"" + (lessonIndex === 0 ? " disabled" : "") + ">" + icon("back", 17) + "</button><span>第 " + (lessonIndex + 1) + " / " + pack.courses.length + " 课</span><button type=\"button\" data-lesson-turn=\"1\" aria-label=\"下一课\"" + (lessonIndex + 1 >= pack.courses.length ? " disabled" : "") + ">" + icon("arrow", 17) + "</button></div></div>" + (course.image ? "<img src=\"" + esc(course.image) + "\" alt=\"雨后花园里的纸船\">" : "") + "</div><div class=\"catalog-items\" aria-label=\"本课内容\">" + (rows.length ? rows.map((item) => "<a class=\"catalog-item" + (active === item && !item.done ? " item-current" : "") + "\" href=\"#/" + esc(item.target) + "\">" + icon(item.icon, 23) + "<strong>" + esc(item.name) + "</strong><span class=\"catalog-item-status\">" + (item.done ? icon("check", 17) : "") + esc(item.label) + "</span>" + icon("chevron", 17) + "</a>").join("") : "<p class=\"empty-note\">这节课的内容正在准备。</p>") + "</div>" + (active ? "<a class=\"btn primary catalog-start\" href=\"#/" + esc(active.target) + "\">" + action + icon("arrow", 21) + "</a>" : "") + "</section></div></main>";
		app.querySelector("#package-select").addEventListener("change", (event) => {
			grade = Number(event.target.value);
			write("grade", grade);
			loadPack();
			render();
			app.querySelector("#package-select")?.focus();
		});
		app.querySelectorAll("[data-course]").forEach((button) => button.addEventListener("click", () => {
			selectLesson(pack.courses.findIndex((item) => item.id === button.dataset.course), ".lesson-row.selected");
		}));
		app.querySelectorAll("[data-lesson-turn]").forEach((button) => button.addEventListener("click", () => {
			selectLesson(lessonIndex + Number(button.dataset.lessonTurn), `[data-lesson-turn="${button.dataset.lessonTurn}"]:enabled`);
		}));
		bindPages(app.querySelector(".catalog-detail"), {
			previous: lessonIndex > 0 ? () => selectLesson(lessonIndex - 1) : void 0,
			next: lessonIndex + 1 < pack.courses.length ? () => selectLesson(lessonIndex + 1) : void 0
		});
		function selectLesson(index, focusSelector) {
			const selected = pack.courses[index];
			if (!selected || selected === course) return;
			pageTurns.turnPage(Math.sign(index - lessonIndex), () => {
				write("course/" + pack.id, selected.id);
				loadCourse(selected);
				render();
				if (focusSelector) (app.querySelector(focusSelector) || app.querySelector(".lesson-row.selected"))?.focus({ preventScroll: true });
			});
		}
	}
	function homePage() {
		const classics = staticPreview ? "https://shiyinxuan020419.github.io/wenyan-ai-recitation-demo/" : localFile ? "../AI带背原型-20261124/AI带背-可点击原型.html" : "/classics/";
		app.innerHTML = "<main class=\"hub-screen\">" + header({
			title: "小象语文",
			back: "",
			right: "<a class=\"catalog-author\" href=\"#/teacher\">" + icon("chart", 20) + "带学进度</a>"
		}) + "<div class=\"hub-grid\"><a href=\"#/courses\" class=\"hub-entry\"><img src=\"./media/paper-boat.webp\" alt=\"花园里的纸船\"><span><strong>大阅读</strong><small>进入课程目录</small>" + icon("arrow", 24) + "</span></a><a href=\"" + esc(classics) + "\" class=\"hub-entry\"><img src=\"./media/classics.webp\" alt=\"小古文故事\"><span><strong>小古文</strong><small>进入小古文</small>" + icon("arrow", 24) + "</span></a></div></main>";
	}
	function instructorPage() {
		const cards = pack.courses.flatMap((item) => {
			const { watch, practice, classroom } = item === course ? state : progressFor(item);
			if (!watch.videoDone && !watch.videoTime && !practice.report && !Object.values(practice.answers ?? {}).some(Boolean)) return [];
			const score = practice.report ? practice.report.score + " / " + practice.report.max : "待提交";
			const focus = practice.report?.focus.find((topic) => topic.missingCount > 0)?.title;
			let phase = practice.report ? "已交卷" : watch.paragraphDone ? "已完成阅读" : "学习中";
			if (classroom.complete) phase = "已完成 AI 精讲";
			else if (classroom.phase === "review") phase = `逐题精讲 · 第 ${classroom.reviewIndex + 1} 题`;
			else if (classroom.phase === "topics") phase = `考点精讲 · ${item.lesson.topics[classroom.topicIndex]?.title || ""}`;
			else if (classroom.phase === "culture") phase = "正在学习文化常识";
			return ["<article class=\"progress-card\"><h2>" + esc(item.title) + "</h2><p>" + phase + " · 练习 " + esc(score) + "</p>" + (focus ? "<p>可继续巩固：" + esc(focus) + "</p>" : "") + "</article>"];
		});
		app.innerHTML = "<main class=\"catalog-screen\">" + header({
			title: "带学进度",
			back: "home",
			middle: esc(pack.name)
		}) + "<div class=\"progress-list\">" + (cards.join("") || "<p class=\"empty-note\">孩子开始后，这里会显示本机学习进度。</p>") + "</div></main>";
	}
	function lockedClass() {
		app.innerHTML = "<main class=\"catalog-screen\">" + header({
			title: "AI 精讲",
			back: "courses",
			middle: esc(course.title)
		}) + "<div class=\"locked-scene\"><span>" + icon("spark", 35) + "</span><h1>先完成应试模拟</h1><p>交卷后，老师会根据你这次的作答逐题讲解。也可以先用示例作答体验课堂。</p><div class=\"locked-actions\"><a class=\"btn primary\" href=\"#/practice\">去做练习" + icon("arrow", 20) + "</a><a class=\"btn secondary\" href=\"#/demo\">先体验 AI 精讲</a></div></div></main>";
	}
	function newDemo(chapter) {
		const lesson = demoCourse.lesson;
		const answers = Object.fromEntries(lesson.questions.map((question) => {
			if (question.id === "q2") return [question.id, question.options.find(({ id }) => id !== question.correctOption).id];
			if (question.id === "q5") return [question.id, "落叶前的水越积越高。"];
			return [question.id, question.correctOption || question.model];
		}));
		const report = transition({
			...newSession(lesson, day),
			phase: "practice",
			answers
		}, lesson, { type: "SUBMIT" }).report;
		return {
			practice: { report },
			classroom: {
				reportKey: `${report.id}:${report.submittedAt}`,
				phase: ["topics", "culture"].includes(chapter) ? chapter : "review",
				reviewIndex: 0,
				topicIndex: 0,
				review: {},
				topics: {},
				complete: false
			}
		};
	}
	function openDemoChapter(chapter) {
		if (parameter === chapter) {
			stopSpeech();
			stopVoice();
			demoState = void 0;
		}
		go(`demo/${chapter}`);
	}
	function stopSpeech() {
		activeSpeech?.finish(false);
		const synth = window.speechSynthesis;
		synth?.cancel();
		if (synth?.paused) synth.resume();
	}
	function browserSpeech(turn, text) {
		if (activeSpeech !== turn) return;
		if (turn.paused) {
			turn.pendingBrowser = () => browserSpeech(turn, text);
			return;
		}
		const synth = window.speechSynthesis;
		if (!synth || typeof SpeechSynthesisUtterance !== "function") {
			turn.finish(false);
			return;
		}
		const utterance = new SpeechSynthesisUtterance(text);
		const localChinese = synth.getVoices().find((voice) => voice.localService && /^zh[-_]CN$/iu.test(voice.lang)) ?? synth.getVoices().find((voice) => voice.localService && /^zh/iu.test(voice.lang));
		if (localChinese) utterance.voice = localChinese;
		utterance.lang = "zh-CN";
		utterance.rate = .87;
		utterance.onstart = turn.started;
		utterance.onend = () => turn.finish(true);
		utterance.onerror = () => turn.finish(false);
		turn.browser = true;
		synth.speak(utterance);
	}
	async function playTts(turn, text) {
		const packagedClip = offline ? offlineClassroomAudio.get(text) : void 0;
		if (offline && !packagedClip || text.length > 500) return browserSpeech(turn, text);
		try {
			if (!packagedClip) {
				const response = await fetch("/api/tts", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ text }),
					signal: turn.controller.signal
				});
				if (!response.ok) throw new Error("TTS unavailable");
				const audioBlob = await response.blob();
				if (activeSpeech !== turn) return;
				turn.url = URL.createObjectURL(audioBlob);
			}
			const audio = new Audio(packagedClip || turn.url);
			turn.audio = audio;
			audio.addEventListener("playing", turn.started);
			audio.addEventListener("ended", () => turn.finish(true), { once: true });
			audio.addEventListener("error", () => turn.fallback(), { once: true });
			if (!turn.paused) await audio.play();
		} catch {
			turn.fallback();
		}
	}
	function pauseSpeech() {
		const turn = activeSpeech;
		if (!turn) return false;
		turn.paused = true;
		turn.audio?.pause();
		if (turn.browser) window.speechSynthesis?.pause();
		return true;
	}
	function resumeSpeech() {
		const turn = activeSpeech;
		if (!turn?.paused) return false;
		turn.paused = false;
		if (turn.audio) turn.audio.play().catch(turn.fallback);
		else if (turn.browser) {
			window.speechSynthesis?.resume();
			turn.started();
		} else if (turn.pendingBrowser) {
			const start = turn.pendingBrowser;
			turn.pendingBrowser = void 0;
			start();
		}
		return true;
	}
	function say(value, { onStart } = {}) {
		const text = String(value ?? "").trim();
		if (!text) return Promise.resolve(false);
		stopSpeech();
		return new Promise((resolve) => {
			const turn = {
				controller: new AbortController(),
				started() {
					if (activeSpeech === turn && !turn.paused) onStart?.();
				},
				releaseAudio() {
					turn.audio?.pause();
					if (turn.url) URL.revokeObjectURL(turn.url);
					turn.audio = void 0;
					turn.url = void 0;
				},
				finish(spoken) {
					if (activeSpeech !== turn) return;
					activeSpeech = void 0;
					turn.controller.abort();
					turn.releaseAudio();
					resolve(spoken);
				},
				fallback() {
					if (activeSpeech !== turn || turn.fallingBack) return;
					turn.fallingBack = true;
					turn.releaseAudio();
					browserSpeech(turn, text);
				}
			};
			activeSpeech = turn;
			playTts(turn, text);
		});
	}
	function stopVoice() {
		const recognizer = activeVoice;
		activeVoice = void 0;
		if (recognizer) recognizer.abort();
	}
	function listen({ onResult, onError, onEnd } = {}) {
		if (!SpeechRecognition) return null;
		stopSpeech();
		stopVoice();
		const recognizer = new SpeechRecognition();
		recognizer.lang = "zh-CN";
		recognizer.interimResults = false;
		recognizer.maxAlternatives = 1;
		activeVoice = recognizer;
		recognizer.onresult = (event) => {
			if (activeVoice !== recognizer) return;
			const transcript = Array.from(event.results).map((result) => result[0].transcript).join("");
			if (transcript) onResult?.(transcript);
		};
		recognizer.onerror = (event) => {
			if (activeVoice === recognizer) onError?.(event.error);
		};
		recognizer.onend = () => {
			if (activeVoice !== recognizer) return;
			activeVoice = void 0;
			onEnd?.();
		};
		try {
			recognizer.start();
			return recognizer;
		} catch {
			activeVoice = void 0;
			return null;
		}
	}
	async function coach(payload) {
		if (!live) return null;
		try {
			const response = await fetch("/api/coach", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload)
			});
			return response.ok ? (await response.json()).text ?? null : null;
		} catch {
			return null;
		}
	}
	function render() {
		const linkedCourse = course;
		const linkedState = state;
		const linkedAuthor = author;
		const key = stateKey(linkedCourse);
		const settingsKey = authorKey();
		const ctx = {
			root: app,
			lesson: linkedCourse.lesson,
			course: linkedCourse,
			state: linkedState,
			author: linkedAuthor,
			route,
			parameter,
			localFile,
			save: () => write(key, linkedState),
			saveAuthor: () => write(settingsKey, linkedAuthor),
			render,
			go,
			say,
			stopSpeech,
			pauseSpeech,
			resumeSpeech,
			listen,
			bindPages,
			turnPage: pageTurns.turnPage,
			get live() {
				return live;
			},
			coach
		};
		app.dataset.route = route;
		app.classList.toggle("author-viewport", route === "author");
		if (route === "courses") courseList();
		else if (route === "home") homePage();
		else if (route === "teacher") instructorPage();
		else if (route === "watch" && course.items.some((item) => item.route === "watch")) renderReading(ctx);
		else if (route === "author" && course.items.some((item) => item.route === "class")) renderAuthor(ctx);
		else if (route === "demo") {
			demoState ||= newDemo(parameter);
			renderClassroom({
				...ctx,
				demo: true,
				parameter: void 0,
				state: demoState,
				lesson: demoCourse.lesson,
				course: demoCourse,
				author: {},
				live: false,
				openDemoChapter,
				save() {}
			});
		} else if (route === "class" && course.items.some((item) => item.route === "class")) if (state.practice.report) renderClassroom(ctx);
		else lockedClass();
		else if ([
			"practice",
			"check",
			"report"
		].includes(route)) renderExam(ctx);
		else go("courses");
		if (storageFailure) app.insertAdjacentHTML("beforeend", "<p class=\"storage-alert\" role=\"status\">浏览器暂时无法保存进度。</p>");
	}
	function updateRoute() {
		const parsed = parseRoute();
		const from = learningPages.indexOf(route);
		const to = learningPages.indexOf(parsed.route);
		const direction = from >= 0 && to >= 0 ? Math.sign(to - from) : 0;
		pageTurns.updateAfterHash(direction, () => {
			if (parsed.route !== route || parsed.parameter !== parameter) {
				stopSpeech();
				stopVoice();
				app.querySelectorAll("video, audio").forEach((media) => media.pause());
				demoState = void 0;
			}
			route = parsed.route;
			parameter = parsed.parameter;
			render();
		});
	}
	window.addEventListener("hashchange", updateRoute);
	window.addEventListener("pagehide", () => {
		if (route && ![
			"courses",
			"home",
			"author",
			"teacher",
			"demo"
		].includes(route)) save();
		stopSpeech();
		stopVoice();
	});
	loadPack();
	updateRoute();
	if (!offline) fetch("/api/coach").then((res) => res.ok ? res.json() : null).then((data) => {
		live = data?.available === true;
	}).catch(() => {});
	//#endregion
})();
