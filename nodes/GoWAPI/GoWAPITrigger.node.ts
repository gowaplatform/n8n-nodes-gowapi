import type { INodeTypeBaseDescription, IVersionedNodeType } from 'n8n-workflow';
import { VersionedNodeType } from 'n8n-workflow';
import {BASE_TRIGGER_DESCRIPTION} from "./base/trigger";
import {GoWAPITriggerV202502} from "./v202502/GoWAPITriggerV202502";

export class GoWAPITrigger extends VersionedNodeType {
	constructor() {
		const baseDescription: INodeTypeBaseDescription = {
			...BASE_TRIGGER_DESCRIPTION,
			defaultVersion: 202502,
		};

		const nodeVersions: IVersionedNodeType['nodeVersions'] = {
			202502: new GoWAPITriggerV202502(),
		};

		super(nodeVersions, baseDescription);
	}
}
