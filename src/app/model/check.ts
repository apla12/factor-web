import { Client } from './client';

export class Check {
	constructor(
		public id: string,
		public number: string,
		public value: string,
		public client: Client
	) { }
}