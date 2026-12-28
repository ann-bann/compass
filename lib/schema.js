export const SCHEMA = 
{
  "type": "object",
  "additionalProperties": false,
  "required": [
  "themes",
  "observations",
  "reflection_questions",
  "needs_action_followup"
  ],
  "properties": {
  "themes": {
  "type": "array",
  "minItems": 1,
  "maxItems": 5,
  "items": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "id",
  "label",
  "scores",
  "confidence",
  "evidence",
  "actions",
  "context"
  ],
  "properties": {
  "id": {
  "type": "string"
  },
  "label": {
  "type": "string"
  },
  "scores": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "aspiration",
  "attention",
  "action"
  ],
  "properties": {
  "aspiration": {
  "type": ["integer", "null"],
  "minimum": 1,
  "maximum": 3
  },
  "attention": {
  "type": ["integer", "null"],
  "minimum": 1,
  "maximum": 3
  },
  "action": {
  "type": ["integer", "null"],
  "minimum": 1,
  "maximum": 3
  }
  }
  },
  "confidence": {
  "type": "string",
  "enum": ["high", "medium", "low"]
  },
  "evidence": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "aspiration",
  "attention",
  "action"
  ],
  "properties": {
  "aspiration": {
  "$ref": "#/$defs/evidence_ids"
  },
  "attention": {
  "$ref": "#/$defs/evidence_ids"
  },
  "action": {
  "$ref": "#/$defs/evidence_ids"
  }
  }
  },
  "actions": {
  "type": "array",
  "items": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "description",
  "classification",
  "source_id"
  ],
  "properties": {
  "description": {
  "type": "string"
  },
  "classification": {
  "type": "string",
  "enum": [
  "direct_execution",
  "goal_supporting",
  "consideration",
  "unrelated"
  ]
  },
  "source_id": {
  "$ref": "#/$defs/question_id"
  }
  }
  }
  },
  "context": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "description",
  "source_ids"
  ],
  "properties": {
  "description": {
  "type": ["string", "null"]
  },
  "source_ids": {
  "$ref": "#/$defs/evidence_ids"
  }
  }
  }
  }
  }
  },
  "observations": {
  "type": "array",
  "minItems": 0,
  "maxItems": 3,
  "items": {
  "type": "object",
  "additionalProperties": false,
  "required": [
  "text",
  "theme_id",
  "evidence_ids",
  "qualification"
  ],
  "properties": {
  "text": {
  "type": "string"
  },
  "theme_id": {
  "type": "string"
  },
  "evidence_ids": {
  "$ref": "#/$defs/evidence_ids"
  },
  "qualification": {
  "type": ["string", "null"]
  }
  }
  }
  },
  "reflection_questions": {
  "type": "array",
  "minItems": 2,
  "maxItems": 2,
  "items": {
  "type": "string"
  }
  },
  "needs_action_followup": {
  "type": "boolean"
  }
  },
  "$defs": {
  "question_id": {
  "type": "string",
  "enum": [
  "AS01",
  "AS02",
  "AT01",
  "AT02",
  "AT03",
  "AC01",
  "AC02",
  "CN01"
  ]
  },
  "evidence_ids": {
  "type": "array",
  "items": {
  "$ref": "#/$defs/question_id"
  },
  "uniqueItems": true
  }
  }
  }