import * as vscode from 'vscode';
import { PlantViewProvider } from './PlantViewProvider';

export function activate(context: vscode.ExtensionContext) {
	console.log("Plant extension activated");
	const provider = new PlantViewProvider(context);

	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			"plantView",
			provider
		)
	);
}