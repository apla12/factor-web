export class Client {
	constructor(
		public id: string,
		public name: string,
		public phone: string,
		public driveLicense: string,
		public dtDriveLicenseExpiration: string,
		public ssn: string,
		public co_signer: string,
		public changeLimit: string,
		public checkLimit: string
	) { }
}