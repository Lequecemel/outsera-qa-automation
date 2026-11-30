const Ajv = require("ajv");
const addFormats = require("ajv-formats");

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

function validateSchema(schema, data) {
  const validate = ajv.compile(schema);
  const isValid = validate(data);

  if (!isValid) {
    throw new Error(
      `Schema validation failed:\n${ajv.errorsText(validate.errors, {
        separator: "\n",
      })}`,
    );
  }

  return true;
}

module.exports = { validateSchema };
