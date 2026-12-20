# Installation

Spark UI distributes source via a shadcn registry. Check the project's components.json for the configured registry namespace and UI alias. Verify the component is missing before adding it.

Use the project's shadcn CLI (4.7.0 or later) with `add <namespace>/<item>` and the framework-specific item from the component page. For example, with the @spark-ui registry configured, add `@spark-ui/dialog-{{framework}}`. If no registry is configured, obtain the Spark registry URL from the project owner.

Preserve local edits when prompted. Check dependencies in example imports, including optional Tabler icons. The component brings functional styles. Import the chosen theme once in global CSS.
