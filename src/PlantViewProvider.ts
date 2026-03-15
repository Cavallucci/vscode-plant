import * as vscode from 'vscode';

export class PlantViewProvider implements vscode.WebviewViewProvider {

	constructor(private readonly context: vscode.ExtensionContext) {}

	resolveWebviewView(
		webviewView: vscode.WebviewView
	) {

		webviewView.webview.options = {
			enableScripts: true
		};

		webviewView.webview.html = this.getHtml(webviewView.webview);
	}

	getHtml(webview: vscode.Webview) {
		return `
		<html>
		<body style="text-align:center">
			<img id="plant" src="https://i.imgur.com/4AiXzf8.png" width="80"/>

			<script>
				let stage = 0;

				setInterval(() => {
					stage++;
					const plant = document.getElementById("plant");

					if(stage === 1) plant.src = "sprout.png";
					if(stage === 2) plant.src = "plant.png";
				}, 5000);
			</script>
		</body>
		</html>
		`;
	}
}