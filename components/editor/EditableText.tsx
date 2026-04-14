"use client"

interface Props {
  tag?: keyof JSX.IntrinsicElements
  initialValue: string
  className?: string
}

/**
 * A text element that is editable in-browser (contentEditable).
 * Changes are reflected in the DOM and printed as-is — no state sync needed.
 */
export default function EditableText({
  tag: Tag = "span",
  initialValue,
  className,
}: Props) {
  // Replace newlines with <br> for multiline content
  const html = initialValue.replace(/\n/g, "<br>")

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
