import { Client } from './client';
import { Check } from './check';
import { User } from './user';

export class CheckExchange {
	constructor(
		public id: string,
		public otherFees: string, // outras taxas
		public totalFees: string, // total de juros
		public amountPaid: string, // valor pago ao cliente

		public client: Client, // dados do client da transacao
		public user: User, // dados do usuario responsavel pela transacao
		public checks: Array<Check> // lista de cheques da transacao
	) { }
}