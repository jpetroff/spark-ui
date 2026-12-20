# DatePicker / parts

Customize individual parts.

```tsx
import { IconCalendar, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { DatePicker, parseDate } from '{{ui}}/date-picker'
import { Field } from '{{ui}}/field'

export default function DatePickerParts() {
  return (
    <Field.Root>
      <Field.Label>Delivery date</Field.Label>
      <DatePicker.Root defaultValue={[parseDate('2026-03-14')]}>
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger asChild>
            <Button variant="outline" icon={<IconCalendar />} aria-label="Open calendar" />
          </DatePicker.Trigger>
        </DatePicker.Control>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="day">
              <DatePicker.ViewControl>
                <DatePicker.PrevTrigger asChild>
                  <Button variant="ghost" icon={<IconChevronLeft />} aria-label="Previous month" />
                </DatePicker.PrevTrigger>
                <DatePicker.RangeText />
                <DatePicker.NextTrigger asChild>
                  <Button variant="ghost" icon={<IconChevronRight />} aria-label="Next month" />
                </DatePicker.NextTrigger>
              </DatePicker.ViewControl>
              <DatePicker.Context>
                {(api) => (
                  <DatePicker.Table>
                    <DatePicker.TableHead>
                      <DatePicker.TableRow>
                        {api.weekDays.map((day) => (
                          <DatePicker.TableHeader key={day.long}>
                            {day.narrow}
                          </DatePicker.TableHeader>
                        ))}
                      </DatePicker.TableRow>
                    </DatePicker.TableHead>
                    <DatePicker.TableBody>
                      {api.weeks.map((week, index) => (
                        <DatePicker.TableRow key={index}>
                          {week.map((day) => (
                            <DatePicker.TableCell key={day.toString()} value={day}>
                              <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                            </DatePicker.TableCell>
                          ))}
                        </DatePicker.TableRow>
                      ))}
                    </DatePicker.TableBody>
                  </DatePicker.Table>
                )}
              </DatePicker.Context>
              <p>Deliveries arrive between 9:00 and 17:00.</p>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </DatePicker.Root>
    </Field.Root>
  )
}
```
