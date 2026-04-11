import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { VersionedNodeType } from 'n8n-workflow';
import {BASE_DESCRIPTION} from "./base/node";
import {GoWAPIv202502} from "./v202502/GoWAPIv202502";

export class GoWAPI extends VersionedNodeType {
	constructor() {
		const baseDescription: INodeTypeBaseDescription = {
			...BASE_DESCRIPTION,
			defaultVersion: 202502,
		};

		const nodeVersions: IVersionedNodeType['nodeVersions'] = {
			202502: new GoWAPIv202502(),
		};

		super(nodeVersions, baseDescription);
	}
}
