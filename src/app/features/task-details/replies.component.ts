// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, Input, Output } from '@angular/core';
// import { CommentNode } from '../../models/comment.model';

// @Component({
// 	selector: 'app-replies',
// 	standalone: true,
// 	imports: [CommonModule],
// 	template: `
// 		<ul class="replies">
// 			<li *ngFor="let r of children">
// 				<div class="comment">
// 					<div class="meta">
// 						<strong>{{ r.author || 'Anonymous' }}</strong>
// 						<span>{{ r.createdAt | date:'short' }}</span>
// 					</div>
// 					<div class="content" [innerHTML]="r.content"></div>
// 					<button class="reply" (click)="reply.emit(r.id)">Reply</button>
// 				</div>
// 				<app-replies [rootId]="r.id" [all]="all" (reply)="reply.emit($event)"></app-replies>
// 			</li>
// 		</ul>
// 	`,
// 	styles: [
// 		`.replies { list-style:none; padding-left: 16px; }
// 		.comment { border-left: 2px solid #eee; margin: 6px 0; padding-left: 8px; }
// 		.reply { background: none; border: 1px solid #ccc; border-radius: 4px; padding: 2px 6px; }`
// 	]
// })
// export class RepliesComponent {
// 	@Input() rootId!: string;
// 	@Input() all: CommentNode[] = [];
// 	@Output() reply = new EventEmitter<string>();

// 	get children(): CommentNode[] {
// 		return this.all.filter(c => c.parentId === this.rootId);
// 	}
// }


