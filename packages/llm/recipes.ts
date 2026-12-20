// Short, type-checked examples for the first lookup. Longer examples live with each component.
export function recipe(name: string, slug: string, react: boolean) {
  const field = (label: string, body: string) =>
    react
      ? `<Field label="${label}">${body}</Field>`
      : `<Field>\n  {#snippet label()}${label}{/snippet}\n  ${body}\n</Field>`
  const group = (body: string) =>
    react
      ? `<Fieldset legend="Plan">${body}</Fieldset>`
      : `<Fieldset>\n  {#snippet legend()}Plan{/snippet}\n  ${body}\n</Fieldset>`
  const choices = `[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]`
  const pair = react
    ? ''
    : '{#snippet first()}Overview{/snippet}\n{#snippet second()}Details{/snippet}\n'
  const first = react ? "'Overview'" : 'first'
  const second = react ? "'Details'" : 'second'
  const panels = `[{ value: 'intro', label: 'Intro', content: ${first} }, { value: 'more', label: 'More', content: ${second} }]`
  type Recipe = [markup: string, supplied: string, usage: string]
  const tour =
    "const tour = useTour({ steps: [{ id: 'a', type: 'dialog', title: 'Welcome', description: 'Explore your workspace.', actions: [{ label: 'Done', action: 'dismiss' }] }] })"
  const toaster = "const toaster = createToaster({ placement: 'top' })"
  const recipes: Record<string, Recipe> = {
    Accordion: [
      pair + `<Accordion items={${panels}} />`,
      'Each item supplies a trigger and an expandable content region.',
      'Set parts.root.multiple for independent sections. Use defaultValue for initial expansion or value with onValueChange for controlled expansion. Both take item values in an array.',
    ],
    AngleSlider: [
      field('Rotation', '<AngleSlider marks={[0, 90, 180, 270]} />'),
      'The dial includes a value readout and optional marks.',
      'Set the initial angle and step on parts.root. Use onValueChange for a live preview and onValueChangeEnd to commit a rotation.',
    ],
    Avatar: [
      '<Avatar name="Ada Lovelace" src="/ada.png" />',
      'The fallback uses the supplied name.',
      'Keep the fallback meaningful when src changes or fails. Use parts.root.onStatusChange to observe image loading. Pair with a visible name in a profile row.',
    ],
    Button: [
      '<Button type="submit">Save</Button>',
      'The native button wraps the label and optional icons and shortcut.',
      'Pass variant, size and native props directly. parts.button applies afterward. Set loading during a pending action. Use variant="inline" for an action inside an input or a row. A shortcut label does not register a key handler.',
    ],
    Carousel: [
      pair + `<Carousel slides={[${first}, ${second}]} />`,
      'Slides share a viewport and navigation controls.',
      'Supply slides in display order. Set prevLabel and nextLabel for the content being browsed. Keep the active slide visible when changing the number of slides per page.',
    ],
    Checkbox: [
      '<Checkbox parts={{ root: { name: "updates" } }}>Email updates</Checkbox>',
      'The control includes an indicator, label and hidden form input.',
      'Use defaultChecked for an initial choice or checked and onCheckedChange on parts.root. Handle the indeterminate state explicitly for a parent controlling a group.',
    ],
    Clipboard: [
      react
        ? '<Clipboard label="Invite" parts={{ root: { value: "Join us" } }} />'
        : '<Clipboard parts={{ root: { value: "Join us" } }}>\n  {#snippet label()}Invite{/snippet}\n</Clipboard>',
      'The assembled control shows the value and copy feedback.',
      'Set parts.root.value to the exact text to copy. Use copyLabel and copiedLabel for the two states. Observe parts.root.onStatusChange for additional feedback.',
    ],
    Collapsible: [
      react
        ? '<Collapsible trigger="Details">Ships tomorrow.</Collapsible>'
        : '<Collapsible>{#snippet trigger()}Details{/snippet}Ships tomorrow.</Collapsible>',
      'The trigger controls one content region.',
      'Use parts.root.defaultOpen for an initially visible section. For shared state pair open with onOpenChange. Use Accordion for multiple coordinated sections.',
    ],
    ColorPicker: [
      field('Accent', '<ColorPicker swatches={["#2563eb", "#10b981"]} />'),
      'The picker combines color controls with optional swatches.',
      'Use parseColor to turn a CSS color into a root value. Set showAlpha={false} for opaque colors. Keep the form name and change handler on parts.root.',
    ],
    Combobox: [
      field('Plan', `<Combobox items={${choices}} />`),
      'The wrapper builds the collection and connects the input to the popup.',
      'Use parts.root.onInputValueChange for text edits and onValueChange for selection. Persist stable item values. For a fixed list without typing use Select.',
    ],
    DateInput: [
      field('Birth date', '<DateInput />'),
      'The segmented control includes a hidden input.',
      'Use parts.root.locale for segment ordering and defaultValue for initial date objects. Read valueAsString from onValueChange for serialization. Use DatePicker when a calendar helps.',
    ],
    DatePicker: [
      field('Appointment', '<DatePicker />'),
      'The assembled picker shows a single-date input and day calendar.',
      'Pass date objects to parts.root.min, max and defaultValue. Use isDateUnavailable for excluded days. Compose the primitives for separate range inputs or custom calendar views.',
    ],
    Dialog: [
      react
        ? '<Dialog title="Edit profile" trigger="Edit">Update your details.</Dialog>'
        : '<Dialog trigger="Edit">\n  {#snippet title()}Edit profile{/snippet}\n  Update your details.\n</Dialog>',
      'Includes backdrop, positioner, titled content and a close button.',
      'Use parts.root.open and onOpenChange for controlled visibility. Text creates a plain trigger. ' +
        (react
          ? 'A custom trigger element must forward props and ref to one focusable element.'
          : 'For a trigger snippet, spread {...props()} onto one focusable element.') +
        ' Keep the title and close action inside Content.',
    ],
    Drawer: [
      react
        ? '<Drawer title="Cart">Two items</Drawer>'
        : '<Drawer>{#snippet title()}Cart{/snippet}Two items</Drawer>',
      'The assembly supplies a trigger, backdrop, grabber and close control.',
      'Choose swipeDirection on parts.root and coordinate visibility with onOpenChange. Use showGrabber to control the handle. Preserve scrolling inside the positioned surface.',
    ],
    Editable: [
      field('Project', '<Editable parts={{ root: { defaultValue: "Spark" } }} />'),
      'The preview switches to an editor with submit and cancel controls.',
      'Use parts.root.onValueCommit for persistence. Keep temporary typing separate from committed data. Change editLabel, submitLabel and cancelLabel together.',
    ],
    Field: [
      field('Email', '<Input type="email" name="email" />'),
      'The label, hint and error share the control’s field context.',
      'Put one control inside Field. Set helperText for persistent guidance. On validation failure, set parts.root.invalid and errorText together. Keep the input name on Input. Use Fieldset for groups.',
    ],
    Fieldset: [
      group('<Checkbox>Pro features</Checkbox>'),
      'The group includes a legend and optional help and error text.',
      'Group related controls under one legend. Keep each label on its own control. Use parts.root.disabled for the group and parts.root.invalid with errorText for a group-level failure.',
    ],
    FileUpload: [
      field('Attachment', '<FileUpload trigger="Browse" />'),
      'Includes a dropzone, file picker, hidden input and file list.',
      'Set accept, maxFiles and maxFileSize on parts.root. Handle rejected files separately from accepted ones. Keep a labeled delete action per item.',
    ],
    FloatingPanel: [
      react
        ? '<FloatingPanel title="Tools" trigger="Show tools">Inspector</FloatingPanel>'
        : '<FloatingPanel trigger="Show tools">{#snippet title()}Tools{/snippet}Inspector</FloatingPanel>',
      'Provides a movable panel with header and window controls.',
      'Set parts.root.defaultSize and minSize for the content. Retain the drag area, resize handles and keyboard controls when replacing the header.',
    ],
    HoverCard: [
      react
        ? '<HoverCard trigger="Spark UI">Component library</HoverCard>'
        : '<HoverCard>{#snippet trigger()}Spark UI{/snippet}Component library</HoverCard>',
      'The trigger and positioned preview are connected.',
      'Set openDelay and closeDelay on parts.root to avoid accidental previews. Use Popover for actions that need deliberate activation.',
    ],
    ImageCropper: [
      '<ImageCropper src="/photo.jpg" alt="Team photo" />',
      'The image and selection share a crop surface.',
      'Set parts.root.aspectRatio to match the destination. Read crop from onCropChange. Use showGrid for alignment and keep the original image available.',
    ],
    Input: [
      '<Input aria-label="Username" name="username" />',
      'Native input props reach the input. The surrounding control box owns the focus ring.',
      'Wrap with Field for a visible label and error text. Use clearable with clearLabel for a reset action. parts.control styles the box. Textarea and NativeSelect share the same import. ' +
        (react
          ? 'Use value with onChange or defaultValue.'
          : 'Use bind:value for two-way updates.'),
    ],
    JsonTreeView: [
      '<JsonTreeView label="Settings" data={{ theme: "modern" }} />',
      'The viewer builds a tree from data.',
      'Limit initial expansion with parts.root.defaultExpandedDepth for large objects. Preserve the label and keyboard traversal when customizing rows.',
    ],
    ListItem: [
      '<ListItem label="Open" shortcut="⌘O" />',
      'The row aligns leading content, label and trailing detail.',
      'Use description for a second line. Let Menu or Select own selection, focus and activation. Set checked explicitly only for a static checkbox display.',
    ],
    Listbox: [
      field('Plan', `<Listbox items={${choices}} />`),
      'Options are visible without opening a popup.',
      'Choose parts.root.selectionMode and handle onValueChange. For multiple choices, pair multiple selection with itemControl="checkbox". Use Select when space is limited.',
    ],
    Marquee: [
      pair + `<Marquee items={[${first}, ${second}]} />`,
      'The track repeats the supplied content.',
      'Tune speed and reverse on parts.root. Keep duplicated content non-interactive. Provide a pause option and a readable static presentation for reduced motion.',
    ],
    Menu: [
      `<Menu trigger="Actions" items={[{ value: 'edit', label: 'Edit' }]} />`,
      'The trigger opens a positioned list of actions.',
      'Dispatch by value in parts.root.onSelect. For checkbox rows supply checked and onCheckedChange. Give secondary actions a keyboard key and handle onAction. Use Select for a form choice.',
    ],
    NavigationMenu: [
      `<NavigationMenu label="Main" items={[{ value: 'docs', label: 'Docs', href: '/docs' }]} />`,
      'Items can be direct links or groups of links.',
      'Give each top-level item a value. Use href for a destination or links for a submenu. Keep navigation semantics and set parts.root.orientation to match the layout.',
    ],
    NumberInput: [
      field('Quantity', `<NumberInput parts={{ root: { min: 0, defaultValue: '1' } }} />`),
      'The text field includes step controls.',
      'Keep the editable value as a string. Configure step and formatOptions on parts.root. Read valueAsNumber in onValueChange and check for an empty or incomplete edit before committing.',
    ],
    Pagination: [
      '<Pagination label="Orders" parts={{ root: { count: 87, pageSize: 20 } }} />',
      'The wrapper supplies page items and previous and next actions.',
      'Set count to the total record count. Read page from parts.root.onPageChange and use pageSize to request the next slice. Reset the page when filtering changes the result set.',
    ],
    PasswordInput: [
      field('Password', '<PasswordInput />'),
      'Includes the password input and visibility trigger.',
      'Choose current-password or new-password autocomplete for the workflow. Use showLabel for the reveal action and parts.root.onVisibilityChange to observe visibility.',
    ],
    PinInput: [
      field('Verification code', '<PinInput length={6} />'),
      'The wrapper creates one cell per character and a hidden input.',
      'Set parts.root.otp for one-time codes. Read valueAsString on onValueComplete. Set the form name on parts.hiddenInput and retain support for pasting the whole code.',
    ],
    Popover: [
      react
        ? '<Popover title="Help" trigger="Hints">Press ? for shortcuts.</Popover>'
        : '<Popover>{#snippet title()}Help{/snippet}{#snippet trigger()}Hints{/snippet}Press ? for shortcuts.</Popover>',
      'The trigger anchors titled content with a close action.',
      'Set parts.root.positioning for placement and gutter. Use open with onOpenChange for a controlled popover. Preserve the positioner around Content.',
    ],
    Progress: [
      react
        ? '<Progress label="Uploading" parts={{ root: { value: 40 } }} />'
        : '<Progress parts={{ root: { value: 40 } }}>{#snippet label()}Uploading{/snippet}</Progress>',
      'The progress indicator includes a label and value display.',
      'Match parts.root.value and max to the same unit. Set formatOptions for display. Use type="circular" for a ring and customize its circle parts instead of the linear track.',
    ],
    QrCode: [
      '<QrCode label="Docs" parts={{ root: { value: "https://example.org/docs" } }} />',
      'The frame labels the encoded pattern.',
      'Set parts.root.value to the exact payload. Add downloadLabel and fileName to offer a PNG. Keep the pattern legible and test scanning with any overlay.',
    ],
    RadioGroup: [
      group(`<RadioGroup items={${choices}} />`),
      'Each option includes a label, control and form input.',
      'Set a shared name and initial defaultValue on parts.root. Use value with onValueChange for a controlled choice. Put the question in the Fieldset legend.',
    ],
    RatingGroup: [
      field('Difficulty', '<RatingGroup parts={{ root: { count: 5 } }} />'),
      'The wrapper renders rating items and a hidden form control.',
      'Set count and allowHalf on parts.root. Keep the preview on hover distinct from the committed rating. Set the form name on parts.hiddenInput.',
    ],
    ScrollArea: [
      `<ScrollArea parts={{ root: { style: ${react ? '{ height: 160 }' : "'height: 160px'"} } }}>Activity log</ScrollArea>`,
      'Provides a viewport and custom scrollbar parts.',
      'Constrain the root size so overflow reaches the viewport. Label parts.viewport when it is a distinct region. Keep scrollbars, thumbs and the corner inside the root.',
    ],
    SegmentGroup: [
      group(`<SegmentGroup items={${choices}} />`),
      'The wrapper renders a labeled segment per item.',
      'Set parts.root.defaultValue to an item value. Pair value with onValueChange for controlled selection. Prefer RadioGroup when labels are long.',
    ],
    Select: [
      field('Plan', `<Select items={${choices}} />`),
      'The wrapper builds a collection, trigger, option popup and hidden select.',
      'Use arrays for parts.root.value or defaultValue. Read value in onValueChange. Set multiple for multiple selection and parts.hiddenSelect.name for forms. Use Combobox when users need to type.',
    ],
    SignaturePad: [
      field('Signature', '<SignaturePad clearLabel="Clear signature" />'),
      'The drawing area includes a clear action.',
      'Configure drawing on parts.root. Use onDrawEnd for completed strokes and allow corrections before saving. Keep the clear control accessible.',
    ],
    Skeleton: [
      '<Skeleton count={3} label="Loading results" />',
      'The rows share a single loading announcement.',
      'Set count to the expected visible rows. Enable icon to reserve a leading column. Use parts.item to control row width. Replace the placeholder when data arrives.',
    ],
    Slider: [
      field('Volume', '<Slider parts={{ root: { defaultValue: [40] } }} />'),
      'The track includes a filled range and a thumb with a hidden input.',
      'For a range set thumbs={2} and provide two values. Use parts.root.min, max and step for bounds. Use onValueChange for live feedback and onValueChangeEnd to commit.',
    ],
    Splitter: [
      pair +
        `<Splitter panels={[{ id: 'a', content: ${first}, size: 40 }, { id: 'b', content: ${second}, size: 60 }]} />`,
      'Resize handles separate the supplied panels.',
      'Use stable panel IDs and sizes totaling 100. Set minSize for content that must stay visible. Match parts.root.orientation to the split and set resizeLabel for the handle.',
    ],
    Steps: [
      pair +
        `<Steps items={[{ title: 'Start', content: ${first} }, { title: 'Finish', content: ${second} }]} />`,
      'The wrapper connects numbered steps to their content and navigation.',
      'Use parts.root.linear for ordered progression. Observe onStepChange for navigation. Supply completed content for the state after the last step.',
    ],
    Swap: [
      react
        ? '<Swap on="Saved" off="Unsaved" parts={{ root: { swap: true } }} />'
        : '<Swap parts={{ root: { swap: true } }}>{#snippet on()}Saved{/snippet}{#snippet off()}Unsaved{/snippet}</Swap>',
      'Two indicators share one boolean state.',
      'Drive parts.root.swap from existing application state. Keep a stable accessible name on a surrounding action if its icon changes.',
    ],
    Switch: [
      '<Switch>Email notifications</Switch>',
      'The wrapper supplies the label, control, thumb and hidden input.',
      'Set parts.root.defaultChecked for the initial setting or use checked and onCheckedChange for controlled updates. Use Checkbox for a choice submitted later.',
    ],
    Tabs: [
      pair +
        `<Tabs label="Settings" items={${panels}} parts={{ root: { defaultValue: 'intro' } }} />`,
      'The tab list and panels share item values.',
      'Use parts.root.value with onValueChange to sync navigation. Set orientation for vertical layouts. Keep each trigger and content pair on the same unique value.',
    ],
    TagsInput: [
      field('Topics', '<TagsInput placeholder="Add a topic" />'),
      'The editor includes removable tags and an input.',
      'Use an array for parts.root.defaultValue. Configure delimiter and addOnPaste for pasted lists. Use clearLabel to distinguish clearing all entries from deleting one.',
    ],
    Timer: [
      '<Timer label="Break" parts={{ root: { countdown: true, startMs: 60000 } }} />',
      'The assembled timer displays units and timer actions.',
      'Set startMs in milliseconds on parts.root. Select units to display and provide actions with labels that match each command.',
    ],
    Toast: [
      react
        ? `${toaster}\nexport function Notifications() {\n  return <Toast toaster={toaster} />\n}`
        : `<Toast {toaster} />`,
      'Mount the region once. Call toaster.create to show a notification.',
      'Keep the store stable across renders. Use ' +
        (react
          ? 'toaster.create({ title: "Saved" })'
          : 'a title snippet with toaster.create({ title })') +
        ' from an action. Pass a region label through parts.toaster. Keep actionable errors near their source.',
    ],
    Toc: [
      `<Toc items={[{ value: 'intro', label: 'Intro', depth: 2 }]}><h2 id="intro">Intro</h2></Toc>`,
      'The outline tracks heading targets.',
      'Use heading IDs as item values and match depth to the heading level. Observe parts.root.onActiveChange when other navigation must follow the active section.',
    ],
    Toggle: [
      '<Toggle>Bold</Toggle>',
      'The button tracks its pressed state.',
      'Use parts.root.defaultPressed initially or pressed with onPressedChange for controlled state. Use ToggleGroup to coordinate related actions.',
    ],
    ToggleGroup: [
      `<ToggleGroup label="Days" items={[{ value: 'sat', label: 'Sat' }, { value: 'sun', label: 'Sun' }]} />`,
      'A labeled group coordinates the toggle items.',
      'Set parts.root.multiple for independent selections. Use an array of item values for defaultValue or value with onValueChange.',
    ],
    Tooltip: [
      react
        ? '<Tooltip content="Updated today">Status</Tooltip>'
        : '<Tooltip trigger="Status">{#snippet content()}Updated today{/snippet}</Tooltip>',
      'The trigger opens a positioned description.',
      'Keep content short and non-interactive. Use parts.root.openDelay and positioning for timing and placement. Use Popover if the content needs a control.',
    ],
    Tour: [
      react
        ? `export function Intro() {\n  ${tour}\n  return <><button onClick={() => tour.start()}>Start</button><Tour tour={tour} /></>\n}`
        : '<button onclick={() => tour().start()}>Start</button>\n<Tour {tour} />',
      'The tour renders the active step, backdrop and controls.',
      'Create the tour once with useTour. Keep step IDs stable and supply dismissal. Mount at document level or in Portal so the backdrop covers the viewport.',
    ],
    TreeView: [
      react
        ? `<TreeView label="Files" nodes={[{ id: 'docs', name: 'Docs' }]} />`
        : `<TreeView nodes={[{ id: 'docs', name: 'Docs' }]}>{#snippet label()}Files{/snippet}</TreeView>`,
      'The wrapper builds a tree collection and renders its branches and leaves.',
      'Set parts.root.defaultExpandedValue to branch IDs. Track selectedValue separately through onSelectionChange. Keep node IDs unique when the hierarchy changes.',
    ],
  }
  const selected = recipes[name]
  if (!selected) return
  const [markup, supplied, usage] = selected
  const extra = name === 'Toast' ? ', createToaster' : name === 'Tour' ? ', useTour' : ''
  const imports = [`import { ${name}${extra} } from '{{ui}}/${slug}'`]
  for (const dependency of ['Field', 'Fieldset', 'Input', 'Checkbox']) {
    if (name !== dependency && new RegExp('<' + dependency + '\\b').test(markup))
      imports.push(`import { ${dependency} } from '{{ui}}/${dependency.toLowerCase()}'`)
  }
  if (!react && name === 'Toast') imports.push(toaster)
  if (!react && name === 'Tour') imports.push(tour)
  const basic = react
    ? imports.join('\n') + '\n\n' + markup
    : `<script lang="ts">\n  ${imports.join('\n  ')}\n</script>\n\n${markup}`
  return { basic, supplied, usage }
}
