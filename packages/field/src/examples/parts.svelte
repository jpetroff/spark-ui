<script lang="ts">
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root required>
  <div style="display: flex; justify-content: space-between">
    <Field.Label>Bio <Field.RequiredIndicator /></Field.Label>
    <small>Markdown supported</small>
  </div>
  <!-- The control wrapper is plain markup with the field's data attributes. -->
  <div data-scope="field" data-part="control" class="spark-field-control">
    <Field.Textarea rows={3} placeholder="Tell us about yourself" />
  </div>
  <Field.HelperText>Shown on your public profile.</Field.HelperText>
  <Field.ErrorText>A bio is required.</Field.ErrorText>
</Field.Root>
