/**
 * Aetheris. A Comfy Dark Purple Theme
 * Made with the Valenced theme studio. Goes in the plugin template's `themes/` folder next to manifest.json.
 * Every base is themed.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'
import { Design } from '@valenced/discord/design'
import { insteadJSX } from '@valenced/react/jsx-runtime'
import { Children, cloneElement, createElement, isValidElement, useSyncExternalStore } from 'react'
import type { ComponentProps, FC, ReactElement, ReactNode } from 'react'
import { StyleSheet } from 'react-native'
import type { StyleProp, ViewStyle } from 'react-native'

// @studio-appearance {"tabs":{"indicator":"#9c9ace"}}

const tabStyle: Partial<Record<'row' | 'text' | 'indicator', string>> = {
	"indicator": "#9c9ace"
}
type NodeProps = { children?: ReactNode; style?: StyleProp<ViewStyle>; animated?: boolean; contentContainerStyle?: StyleProp<ViewStyle> }
type ItemProps = NodeProps & { selected: boolean; index: number; state: unknown; label: string }
let styling = false
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }
let originalTabs: typeof Design.Tabs
const itemWrappers = new Map<FC<ItemProps>, FC<ItemProps>>()
function styleItem(node: ReactNode): ReactNode {
	if (!isValidElement<NodeProps>(node)) return node
	const item = node as ReactElement<ItemProps>
	if (typeof item.type === 'function' && typeof item.props.index === 'number' && typeof item.props.selected === 'boolean' && item.props.state && typeof item.props.label === 'string') {
		const Original = item.type as FC<ItemProps>
		let Styled = itemWrappers.get(Original)
		if (!Styled) {
			Styled = props => {
				const enabled = useSyncExternalStore(subscribe, () => styling)
				const result = Original(props) as ReactElement<NodeProps>
				if (!enabled || !isValidElement(result)) return result
				const color = tabStyle.text
				return cloneElement(result, {}, Children.map(result.props.children, child =>
					color && isValidElement<NodeProps>(child) ? cloneElement(child, { animated: false, style: { color } as ViewStyle }) : child))
			}
			itemWrappers.set(Original, Styled)
		}
		return createElement(Styled, { ...item.props, key: item.key })
	}
	// The indicator sits inside the absolute overlay; keep its animated width and position.
	if (tabStyle.indicator && StyleSheet.flatten(node.props.style)?.position === 'absolute') {
		return cloneElement(node, {}, Children.map(node.props.children, child =>
			isValidElement<NodeProps>(child) ? cloneElement(child, { style: [child.props.style, { backgroundColor: tabStyle.indicator }] }) : child))
	}
	return cloneElement(node, {}, Children.map(node.props.children, styleItem))
}
function StyledTabs(props: ComponentProps<typeof Design.Tabs>) {
	const enabled = useSyncExternalStore(subscribe, () => styling)
	const result = originalTabs(props) as ReactElement<NodeProps>
	if (!enabled || !isValidElement(result)) return result
	return cloneElement(result, { ...(tabStyle.row ? { style: [result.props.style, { backgroundColor: tabStyle.row }], contentContainerStyle: [result.props.contentContainerStyle, { paddingTop: 12 }] } : {}) }, Children.map(result.props.children, styleItem))
}


const colors: ThemeColors = {
	semantic: {
		dark: {
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#08022880', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#080228', // outlines the server panel
			BACKGROUND_ACCENT: '#360099',
			BACKGROUND_APP_LAUNCHER_CARD_DEFAULT: '#0f034d',
			BACKGROUND_APP_LAUNCHER_ROW_DEFAULT: '#080228',
			BACKGROUND_BASE_LOW: '#080228', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#080228', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#080228', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#360099', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_CRITICAL: '#7150eb',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#8957ff', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_WARNING: '#faa61a1a',
			BACKGROUND_MOD_MUTED: '#ffffff12', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#ffffff14', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#ffffff0f', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#15013b', // colours the highlighted context-menu action
			BACKGROUND_SECONDARY_ALT: '#080228',
			BACKGROUND_SURFACE_HIGH: '#080327', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#080327', // colours the default toast surface
			BADGE_NOTIFICATION_BACKGROUND: '#7150eb', // colours the notification badge fill
			BORDER_FEEDBACK_CRITICAL: '#7150eb',
			BORDER_FEEDBACK_INFO: '#5a76a8',
			BORDER_FEEDBACK_POSITIVE: '#43b581',
			BORDER_FEEDBACK_WARNING: '#faa61a',
			BORDER_FOCUS: '#5a76a8',
			BORDER_MUTED: '#ffffff12', // outlines the floating profile bar
			BORDER_STRONG: '#ffffff26', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#ffffff1c', // colours Settings row separators, the Inbox header...
			BUTTON_DANGER_BACKGROUND_DISABLED: '#7150eb',
			CARD_BACKGROUND_DEFAULT: '#080228',
			CARD_MUTED_BG: '#080228', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#9360f07a',
			CARD_SECONDARY_BACKGROUND_ACTIVE: '#080228',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#080228', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0f034d',
			CARD_SECONDARY_PRESSED_BG: '#080228',
			CHANNEL_BACKGROUND_DEFAULT: '#080228', // colours the message-list background
			CHANNEL_ICON: '#8957ff', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#8957ff',
			CHANNELTEXTAREA_BACKGROUND: '#080228',
			CHAT_BANNER_BG: '#080228', // colours the add-channel banner surface
			CHAT_BORDER: '#0c0c0e',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#080228',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#cbadff', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#9360f0',
			CHAT_INPUT_BACKGROUND: '#0c0c0e',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#cbadff', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#9360f0', // colours the send button when a message draft is present
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#cbadff', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#9360f0', // colours the outline of checked checkboxes
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#43b581', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#43b581', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#43b581', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#43b581', // colours the outline of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#7150eb', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#2409aa', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#7150eb', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#7150eb', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#080228', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#9360f08a', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#9360f07a', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#7150eb', // colours the critical secondary button label
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#9360f08a', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#cbadff', // colours the icon-only button glyph
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#080228cc', // colours the fill of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#8949ff',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#8949ff', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#9360f014', // colours the outline of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#9360f0', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_DEFAULT: '#9360f014', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#cbadff', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#0f034d',
			EMBED_BACKGROUND: '#0e0449', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#080228',
			GRADIENT_PROGRESS_PILL_BACKGROUND: '#cbadff',
			GUILD_FOLDER_BACKGROUND: '#9360f04d',
			GUILD_PROFILE_BANNER_BACKGROUND_DEFAULT: '#080228',
			ICON_DEFAULT: '#cbadff', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#7150eb', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#5a76a8',
			ICON_FEEDBACK_NOTIFICATION: '#7150eb',
			ICON_FEEDBACK_POSITIVE: '#43b581', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#faa61a',
			ICON_MUTED: '#cbadff', // colours the emoji sheet handle
			ICON_STATUS_DND: '#7150eb',
			ICON_STATUS_IDLE: '#faa61a',
			ICON_STATUS_OFFLINE: '#9360f0',
			ICON_STATUS_ONLINE: '#43b581',
			ICON_STRONG: '#cbadff', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#cbadff', // colours the back and search icons in this header
			ICON_VOICE_CONNECTED: '#43b581', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#7150eb',
			ICON_VOICE_MUTED: '#7150eb',
			ICON_VOICE_SPEAKING: '#43b581',
			INPUT_BACKGROUND_DEFAULT: '#9360f01a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_DEFAULT: '#8957ff52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#7150eb', // colours the outline of inputs in an error state
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#8949ff', // colours the placeholder text inside the empty Settings...
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#9360f07a',
			INTERACTIVE_BACKGROUND_ACTIVE: '#ffffff14', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#ffffff0f',
			INTERACTIVE_BACKGROUND_SELECTED: '#ffffff1a',
			INTERACTIVE_ICON_ACTIVE: '#9360f0',
			INTERACTIVE_ICON_DEFAULT: '#cbadff', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#8949ff',
			INTERACTIVE_MUTED: '#8957ff',
			INTERACTIVE_TEXT_ACTIVE: '#9360f0', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#cbadff', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#8949ff',
			KEYWORD_HIGHLIGHT_BACKGROUND: '#080228',
			MENTION_BACKGROUND: '#3344c44d',
			MENTION_FOREGROUND: '#9cfaff', // colours the text inside a rendered mention
			MESSAGE_BACKGROUND_HOVER: '#ffffff0d',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#080327', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#080327',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#3344c417', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#3344c433',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#9360f0', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#080228', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#080228', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#080228', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#392a83',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#000000b2',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#ffffff1a',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#7150eb33', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#7150eb', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#0f034d', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#080228ef', // colours the message-composer surface
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#0f034d',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#0f034d',
			MOBILE_COMMAND_BAR_BACKGROUND: '#0c0c0e',
			MOBILE_COMMAND_BAR_DIVIDER: '#0f034d',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#080228', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#080228',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#3344c417', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#080327', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#0f034d', // colours the command suggestion panel background
			MOBILE_FLOATINGBAR_BACKGROUND: '#0f034d', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#0f034d',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0f034d', // colours the profile bar backing when a nameplate is active
			MOBILE_FLOATINGBAR_BACKGROUND_SCRIM: '#080228',
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#360099', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#cbadff', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_ICON_DEFAULT: '#cbadff',
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#080228', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#080228',
			MOBILE_SEARCHBAR_GRADIENT_BACKGROUND: '#080228',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#9360f01a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#080228', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#cbadff', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#9360f07a',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#0f034d', // colours the native New channel badge surface
			MOBILE_TYPING_INDICATOR_BACKGROUND_DEFAULT: '#080228',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#9360f0',
			MOBILE_VOICE_PANEL_BACKGROUND: '#080228',
			MOBILE_VOICE_PANEL_BADGE_BACKGROUND: '#0f034d',
			MODAL_BACKGROUND: '#360099',
			MODAL_FOOTER_BACKGROUND: '#360099',
			PANEL_BG: '#080228', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#080228',
			POLLS_VICTOR_FILL: '#43b58180',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#9360f0',
			PROGRESSBAR_TRACK_BACKGROUND: '#9360f08a',
			RADIO_BORDER_DEFAULT: '#cbadff', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#9360f08a', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#9360f026',
			REACTION_BORDER_REACTED_DEFAULT: '#8949ff',
			REACTION_TEXT_DEFAULT: '#cbadff',
			REACTION_TEXT_REACTED_DEFAULT: '#9360f0',
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#080228', // colours tertiary toolbar button backgrounds
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d8c7ff', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#cbadff', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#080228',
			SHARE_CHAT_INPUT_BACKGROUND: '#0c0c0e',
			SLIDER_TRACK_BACKGROUND: '#595a63', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#9360f0', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#392a83', // colours the cover over hidden spoiler text
			STAGE_CARD_PILL_BG: '#080228',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#080228', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#ffffff12', // colours the divider below the channel header
			STATUS_DANGER: '#b52258',
			SWITCH_BACKGROUND_DEFAULT: '#9360f029', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#9360f029', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#9360f029', // colours the track outline of switches that are on
			TAB_BAR_BACKGROUND: '#131c63e5',
			TAB_LABEL_TEXT_DEFAULT: '#cbadff',
			TABLEROW_BACKGROUND_DEFAULT: '#080228', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#080228',
			TABLEROW_ICON_COLOR_DEFAULT: '#cbadff', // colours the leading icons in Settings rows
			TEXT_BRAND: '#cbadff', // colours the improved update heading and divider
			TEXT_DEFAULT: '#cbadff', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#7150eb', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#5a76a8',
			TEXT_FEEDBACK_POSITIVE: '#43b581', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#faa61a', // colours the in progress update heading and divider
			TEXT_LINK: '#9360f0', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#c3a9ff', // colours trailing Settings details, the chat composer...
			TEXT_STATUS_DND: '#7150eb',
			TEXT_STATUS_IDLE: '#faa61a',
			TEXT_STATUS_OFFLINE: '#9360f0',
			TEXT_STATUS_ONLINE: '#43b581', // colours the online-status dot beside the member count
			TEXT_STRONG: '#cbadff', // colours primary Settings row labels
			TEXT_SUBTLE: '#c3a9ff', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#43b581',
			TEXT_VOICE_DISCONNECTED: '#7150eb',
			TEXT_VOICE_SPEAKING: '#43b581',
			USER_PROFILE_CONTAINER_BACKGROUND: '#0f034d',
			USER_PROFILE_GRADIENT_BACKGROUND: '#080228cc', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ACCENT_BACKGROUND: '#080228',
			VOICE_CHANNEL_USER_LIMIT_BACKGROUND: '#080228',
			VOICE_CHANNEL_USER_LIMIT_ICON: '#9360f0',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#9360f0',
		},
		darker: {
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#08022880', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#080228', // outlines the server panel
			BACKGROUND_ACCENT: '#360099',
			BACKGROUND_APP_LAUNCHER_CARD_DEFAULT: '#0f034d',
			BACKGROUND_APP_LAUNCHER_ROW_DEFAULT: '#080228',
			BACKGROUND_BASE_LOW: '#080228', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#080228', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#080228', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#360099', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_CRITICAL: '#7150eb',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#8957ff', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_WARNING: '#faa61a1a',
			BACKGROUND_MOD_MUTED: '#ffffff12', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#ffffff14', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#ffffff0f', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#15013b', // colours the highlighted context-menu action
			BACKGROUND_SECONDARY_ALT: '#080228',
			BACKGROUND_SURFACE_HIGH: '#080327', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#080228', // colours the default toast surface
			BADGE_NOTIFICATION_BACKGROUND: '#7150eb', // colours the notification badge fill
			BORDER_FEEDBACK_CRITICAL: '#7150eb',
			BORDER_FEEDBACK_INFO: '#5a76a8',
			BORDER_FEEDBACK_POSITIVE: '#43b581',
			BORDER_FEEDBACK_WARNING: '#faa61a',
			BORDER_FOCUS: '#5a76a8',
			BORDER_MUTED: '#ffffff12', // outlines the floating profile bar
			BORDER_STRONG: '#ffffff26', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#ffffff1c', // colours Settings row separators, the Inbox header...
			BUTTON_DANGER_BACKGROUND_DISABLED: '#7150eb',
			CARD_BACKGROUND_DEFAULT: '#080228',
			CARD_MUTED_BG: '#080228', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#9360f07a',
			CARD_SECONDARY_BACKGROUND_ACTIVE: '#080228',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#080228', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0f034d',
			CARD_SECONDARY_PRESSED_BG: '#080228',
			CHANNEL_BACKGROUND_DEFAULT: '#080228', // colours the message-list background
			CHANNEL_ICON: '#8957ff', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#8957ff',
			CHANNELTEXTAREA_BACKGROUND: '#080228',
			CHAT_BANNER_BG: '#080228', // colours the add-channel banner surface
			CHAT_BORDER: '#0c0c0e',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#080228',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#cbadff', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#9360f0',
			CHAT_INPUT_BACKGROUND: '#0c0c0e',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#cbadff', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#9360f0', // colours the send button when a message draft is present
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#cbadff', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#9360f0', // colours the outline of checked checkboxes
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#43b581', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#43b581', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#43b581', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#43b581', // colours the outline of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#7150eb', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#2409aa', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#7150eb', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#7150eb', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#080228', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#9360f08a', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#9360f07a', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#7150eb', // colours the critical secondary button label
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#9360f08a', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#cbadff', // colours the icon-only button glyph
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#080228cc', // colours the fill of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#8949ff',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#8949ff', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#9360f014', // colours the outline of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#9360f0', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_DEFAULT: '#9360f014', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#cbadff', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#0f034d',
			EMBED_BACKGROUND: '#0e0449', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#080228',
			GRADIENT_PROGRESS_PILL_BACKGROUND: '#cbadff',
			GUILD_FOLDER_BACKGROUND: '#9360f04d',
			GUILD_PROFILE_BANNER_BACKGROUND_DEFAULT: '#080228',
			ICON_DEFAULT: '#cbadff', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#7150eb', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#5a76a8',
			ICON_FEEDBACK_NOTIFICATION: '#7150eb',
			ICON_FEEDBACK_POSITIVE: '#43b581', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#faa61a',
			ICON_MUTED: '#cbadff', // colours the emoji sheet handle
			ICON_STATUS_DND: '#7150eb',
			ICON_STATUS_IDLE: '#faa61a',
			ICON_STATUS_OFFLINE: '#9360f0',
			ICON_STATUS_ONLINE: '#43b581',
			ICON_STRONG: '#cbadff', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#cbadff', // colours the back and search icons in this header
			ICON_VOICE_CONNECTED: '#43b581', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#7150eb',
			ICON_VOICE_MUTED: '#7150eb',
			ICON_VOICE_SPEAKING: '#43b581',
			INPUT_BACKGROUND_DEFAULT: '#9360f01a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_DEFAULT: '#8957ff52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#7150eb', // colours the outline of inputs in an error state
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#8949ff', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#080228',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#9360f07a',
			INTERACTIVE_BACKGROUND_ACTIVE: '#ffffff14', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#ffffff0f',
			INTERACTIVE_BACKGROUND_SELECTED: '#ffffff1a',
			INTERACTIVE_ICON_ACTIVE: '#9360f0',
			INTERACTIVE_ICON_DEFAULT: '#cbadff', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#8949ff',
			INTERACTIVE_MUTED: '#8957ff',
			INTERACTIVE_TEXT_ACTIVE: '#9360f0', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#cbadff', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#8949ff',
			KEYWORD_HIGHLIGHT_BACKGROUND: '#080228',
			MENTION_BACKGROUND: '#3344c44d',
			MENTION_FOREGROUND: '#9cfaff', // colours the text inside a rendered mention
			MESSAGE_BACKGROUND_HOVER: '#ffffff0d',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#080327', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#080327',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#3344c417', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#3344c433',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#9360f0', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#080228', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#080228', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#080228', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#392a83',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#000000b2',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#ffffff1a',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#7150eb33', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#7150eb', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#0f034d', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#080228ef', // colours the message-composer surface
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#0f034d',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#0f034d',
			MOBILE_COMMAND_BAR_BACKGROUND: '#0c0c0e',
			MOBILE_COMMAND_BAR_DIVIDER: '#0f034d',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#080228', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#080228',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#3344c417', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#080327', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#0f034d', // colours the command suggestion panel background
			MOBILE_FLOATINGBAR_BACKGROUND: '#0f034d', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#0f034d',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0f034d', // colours the profile bar backing when a nameplate is active
			MOBILE_FLOATINGBAR_BACKGROUND_SCRIM: '#080228',
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#360099', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#cbadff', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_ICON_DEFAULT: '#cbadff',
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#080228', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#080228',
			MOBILE_SEARCHBAR_GRADIENT_BACKGROUND: '#080228',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#9360f01a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#080228', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#cbadff', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#9360f07a',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#0f034d', // colours the native New channel badge surface
			MOBILE_TYPING_INDICATOR_BACKGROUND_DEFAULT: '#080228',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#9360f0',
			MOBILE_VOICE_PANEL_BACKGROUND: '#080228',
			MOBILE_VOICE_PANEL_BADGE_BACKGROUND: '#0f034d',
			MODAL_BACKGROUND: '#360099',
			MODAL_FOOTER_BACKGROUND: '#360099',
			PANEL_BG: '#080228', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#080228',
			POLLS_VICTOR_FILL: '#43b58180',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#9360f0',
			PROGRESSBAR_TRACK_BACKGROUND: '#9360f08a',
			RADIO_BORDER_DEFAULT: '#cbadff', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#9360f08a', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#9360f026',
			REACTION_BORDER_REACTED_DEFAULT: '#8949ff',
			REACTION_TEXT_DEFAULT: '#cbadff',
			REACTION_TEXT_REACTED_DEFAULT: '#9360f0',
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#080228', // colours tertiary toolbar button backgrounds
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d8c7ff', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#cbadff', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#080228',
			SHARE_CHAT_INPUT_BACKGROUND: '#0c0c0e',
			SLIDER_TRACK_BACKGROUND: '#595a63', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#9360f0', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#392a83', // colours the cover over hidden spoiler text
			STAGE_CARD_PILL_BG: '#080228',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#080228', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#ffffff12', // colours the divider below the channel header
			STATUS_DANGER: '#b52258',
			SWITCH_BACKGROUND_DEFAULT: '#9360f029', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#9360f029', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#9360f029', // colours the track outline of switches that are on
			TAB_BAR_BACKGROUND: '#131c63e5',
			TAB_LABEL_TEXT_DEFAULT: '#cbadff',
			TABLEROW_BACKGROUND_DEFAULT: '#080228', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#080228',
			TABLEROW_ICON_COLOR_DEFAULT: '#cbadff', // colours the leading icons in Settings rows
			TEXT_BRAND: '#cbadff', // colours the improved update heading and divider
			TEXT_DEFAULT: '#cbadff', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#7150eb', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#5a76a8',
			TEXT_FEEDBACK_POSITIVE: '#43b581', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#faa61a', // colours the in progress update heading and divider
			TEXT_LINK: '#9360f0', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#c3a9ff', // colours trailing Settings details, the chat composer...
			TEXT_STATUS_DND: '#7150eb',
			TEXT_STATUS_IDLE: '#faa61a',
			TEXT_STATUS_OFFLINE: '#9360f0',
			TEXT_STATUS_ONLINE: '#43b581', // colours the online-status dot beside the member count
			TEXT_STRONG: '#cbadff', // colours primary Settings row labels
			TEXT_SUBTLE: '#c3a9ff', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#43b581',
			TEXT_VOICE_DISCONNECTED: '#7150eb',
			TEXT_VOICE_SPEAKING: '#43b581',
			USER_PROFILE_CONTAINER_BACKGROUND: '#0f034d',
			USER_PROFILE_GRADIENT_BACKGROUND: '#080228cc', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ACCENT_BACKGROUND: '#080228',
			VOICE_CHANNEL_USER_LIMIT_BACKGROUND: '#080228',
			VOICE_CHANNEL_USER_LIMIT_ICON: '#9360f0',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#9360f0',
		},
		light: {
			ANDROID_NAVIGATION_SCRIM_BACKGROUND: '#d1d0f480', // colours the navigation strip while the picker is open
			APP_FRAME_BORDER: '#b6b0e347', // outlines the server panel
			BACKGROUND_BASE_LOWEST: '#d3d0eb', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#9360f0', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_CRITICAL: '#7150eb',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#adabfe', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_WARNING: '#faa61a1a',
			BACKGROUND_MOD_MUTED: '#8949ff14', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#8949ff29', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#adabfe', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#8949ff29', // colours the highlighted context-menu action
			BACKGROUND_SURFACE_HIGH: '#d1d0f4', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#cbadff', // colours the default toast surface
			BADGE_NOTIFICATION_BACKGROUND: '#7150eb', // colours the notification badge fill
			BORDER_FEEDBACK_CRITICAL: '#7150eb',
			BORDER_FEEDBACK_INFO: '#5a76a8',
			BORDER_FEEDBACK_POSITIVE: '#43b581',
			BORDER_FEEDBACK_WARNING: '#faa61a',
			BORDER_FOCUS: '#5a76a8',
			BUTTON_DANGER_BACKGROUND_DISABLED: '#7150eb',
			CARD_MUTED_BG: '#ffffff', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#8949ff29',
			CHANNEL_ICON: '#8957ff', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#080228',
			CHAT_BORDER: '#cbadff',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#9360f0', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#9360f0',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#9360f0', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#9360f0', // colours the send button when a message draft is present
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#9360f0', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#9360f0', // colours the outline of checked checkboxes
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#43b581', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#43b581', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#43b581', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#43b581', // colours the outline of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#7150eb', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#7150eb', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#7150eb', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#7150eb', // colours the outline of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#8949ff3d', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#8949ff29', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#7150eb', // colours the critical secondary button label
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#8949ff3d', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#9360f0', // colours the icon-only button glyph
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#3344c44d', // colours the fill of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#8949ff',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#452d70', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#8949ff', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#9360f014', // colours the outline of primary buttons
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#cbadff', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_DEFAULT: '#9360f014', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#732cf5', // colours the label text of secondary and tertiary buttons
			EMBED_BACKGROUND_ALTERNATE: '#cbadff',
			GUILD_FOLDER_BACKGROUND: '#8949ff14',
			ICON_DEFAULT: '#080228', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#7150eb', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#5a76a8',
			ICON_FEEDBACK_NOTIFICATION: '#7150eb',
			ICON_FEEDBACK_POSITIVE: '#43b581', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#faa61a',
			ICON_MUTED: '#8949ff', // colours the emoji sheet handle
			ICON_STATUS_DND: '#7150eb',
			ICON_STATUS_IDLE: '#faa61a',
			ICON_STATUS_OFFLINE: '#080228',
			ICON_STATUS_ONLINE: '#43b581',
			ICON_SUBTLE: '#9360f0', // colours the back and search icons in this header
			ICON_VOICE_CONNECTED: '#43b581', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#7150eb',
			ICON_VOICE_MUTED: '#7150eb',
			ICON_VOICE_SPEAKING: '#43b581',
			INPUT_BACKGROUND_DEFAULT: '#9360f01a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_DEFAULT: '#8957ff52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#7150eb', // colours the outline of inputs in an error state
			INPUT_ICON_DEFAULT: '#080228', // colours the magnifying-glass icon in the Settings search...
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#080228', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#080228',
			INPUT_TEXT_ERROR_DEFAULT: '#080228',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#8949ff29',
			INTERACTIVE_BACKGROUND_ACTIVE: '#8949ff33', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#8949ff29',
			INTERACTIVE_BACKGROUND_SELECTED: '#8949ff3d',
			INTERACTIVE_ICON_DEFAULT: '#9360f0', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#080228',
			INTERACTIVE_TEXT_ACTIVE: '#8957ff', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#9360f0', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#080228',
			MENTION_BACKGROUND: '#9360f026',
			MENTION_FOREGROUND: '#8949ff', // colours the text inside a rendered mention
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#9360f01a', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#9360f033',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#392a833e', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#faa61a33',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#080228', // colours conversation names in the Messages list
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#8949ff14',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#7150eb33', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#7150eb', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#efeff1f0', // colours the message-composer surface
			MOBILE_COMMAND_BAR_DIVIDER: '#9360f0',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#3344c417', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#d1d0f4', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#d1d0f4', // colours the profile bar backing when a nameplate is active
			MOBILE_GUILDBAR_ICON_DEFAULT: '#9360f0', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_ICON_DEFAULT: '#9360f0',
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#3344c433', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#8949ff', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#8949ff29',
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#9360f0',
			PANEL_BG: '#4233c433', // colours the server channel-list panel
			PROGRESSBAR_INDICATOR_BACKGROUND: '#9360f0',
			PROGRESSBAR_TRACK_BACKGROUND: '#8949ff3d',
			RADIO_BORDER_DEFAULT: '#9360f0', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#8949ff3d', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#9360f026',
			REACTION_BORDER_REACTED_DEFAULT: '#8949ff',
			REACTION_TEXT_DEFAULT: '#9360f0',
			REACTION_TEXT_HOVER: '#080228',
			REACTION_TEXT_REACTED_DEFAULT: '#8949ff',
			REDESIGN_BUTTON_TERTIARY_TEXT: '#080228', // colours tertiary toolbar button icons
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#392a83', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#392a83', // colours unread channel names in the server list
			SPINE_DEFAULT: '#8957ff', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#d1d0f4', // colours the cover over hidden spoiler text
			SWITCH_BACKGROUND_DEFAULT: '#8949ff29', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#8949ff29', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#8949ff29', // colours the track outline of switches that are on
			TAB_LABEL_TEXT_DEFAULT: '#9360f0',
			TABLEROW_ICON_COLOR_DEFAULT: '#9360f0', // colours the leading icons in Settings rows
			TEXT_BRAND: '#9360f0', // colours the improved update heading and divider
			TEXT_DEFAULT: '#8949ff', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#7150eb', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#5a76a8',
			TEXT_FEEDBACK_POSITIVE: '#43b581', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#faa61a', // colours the in progress update heading and divider
			TEXT_LINK: '#9360f0', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#8949ff', // colours trailing Settings details, the chat composer...
			TEXT_STATUS_DND: '#7150eb',
			TEXT_STATUS_IDLE: '#faa61a',
			TEXT_STATUS_OFFLINE: '#080228',
			TEXT_STATUS_ONLINE: '#43b581', // colours the online-status dot beside the member count
			TEXT_STRONG: '#000000', // colours primary Settings row labels
			TEXT_SUBTLE: '#392a83', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#43b581',
			TEXT_VOICE_DISCONNECTED: '#7150eb',
			TEXT_VOICE_SPEAKING: '#43b581',
			USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#080228', // section headings on profiles, like "Bio"
			VOICE_CHANNEL_USER_LIMIT_ICON: '#080228',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#080228',
		},
		midnight: {
			ACTIVITY_TIMEBAR_PROGRESS_BACKGROUND: '#9360f0',
			APP_FRAME_BORDER: '#080228', // outlines the server panel
			BACKGROUND_ACCENT: '#360099',
			BACKGROUND_BASE_LOW: '#080228', // colours the Inbox header and list, the Username and...
			BACKGROUND_BASE_LOWER: '#080228', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#080228', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#360099', // colours the selected Messages button in the server sidebar
			BACKGROUND_FEEDBACK_CRITICAL: '#7150eb',
			BACKGROUND_FEEDBACK_NOTIFICATION: '#8957ff', // fills direct-mention count pills and the notification...
			BACKGROUND_FEEDBACK_WARNING: '#faa61a1a',
			BACKGROUND_MOD_MUTED: '#ffffff12', // colours the floating sheet drag handle
			BACKGROUND_MOD_NORMAL: '#ffffff14', // colours the Boost Goal pill background
			BACKGROUND_MOD_STRONG: '#ffffff0f', // fills lower-priority mention count pills and the...
			BACKGROUND_MOD_SUBTLE: '#15013b', // colours the highlighted context-menu action
			BACKGROUND_SCRIM: '#080228bf', // dims the area behind bottom sheets, including the server...
			BACKGROUND_SECONDARY_ALT: '#080228',
			BACKGROUND_SURFACE_HIGH: '#080327', // fills raised cards and the ring around the unread Pinned...
			BACKGROUND_SURFACE_HIGHEST: '#080228', // colours the default toast surface
			BADGE_NOTIFICATION_BACKGROUND: '#7150eb', // colours the notification badge fill
			BORDER_FEEDBACK_CRITICAL: '#7150eb',
			BORDER_FEEDBACK_INFO: '#5a76a8',
			BORDER_FEEDBACK_POSITIVE: '#43b581',
			BORDER_FEEDBACK_WARNING: '#faa61a',
			BORDER_FOCUS: '#5a76a8',
			BORDER_MUTED: '#ffffff12', // outlines the floating profile bar
			BORDER_STRONG: '#ffffff26', // colours the strong outline of a native Card
			BORDER_SUBTLE: '#ffffff1c', // colours Settings row separators, the Inbox header...
			BUTTON_DANGER_BACKGROUND_DISABLED: '#7150eb',
			CARD_BACKGROUND_DEFAULT: '#080228',
			CARD_BORDER_DEFAULT: '#8957ff24',
			CARD_MUTED_BG: '#080228', // colours grouped Settings and action-sheet rows, and...
			CARD_MUTED_PRESSED_BG: '#8957ff1f',
			CARD_SECONDARY_BACKGROUND_DEFAULT: '#080228', // colours the surface of a native secondary Card
			CARD_SECONDARY_BG: '#0f034d',
			CARD_SECONDARY_PRESSED_BG: '#080228',
			CHANNEL_BACKGROUND_DEFAULT: '#080228', // colours the message-list background
			CHANNEL_ICON: '#8957ff', // colours channel icons for read channels and Channels & Roles
			CHANNELS_DEFAULT: '#8957ff',
			CHANNELTEXTAREA_BACKGROUND: '#080228',
			CHAT_BANNER_BG: '#080228', // colours the add-channel banner surface
			CHAT_BORDER: '#080228',
			CHAT_INPUT_ACTION_BUTTON_BACKGROUND: '#9360f01a',
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#cbadff', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ACTION_ICON_ACTIVE_TINT: '#9360f0',
			CHAT_INPUT_BACKGROUND: '#9360f01a',
			CHAT_INPUT_ICON_DEFAULT_TINT: '#cbadff', // colours the emoji-picker toggle in the composer
			CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND: '#9360f0', // colours the send button when a message draft is present
			CHECKBOX_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the fill of checked checkboxes
			CHECKBOX_BORDER_DEFAULT: '#cbadff', // colours the outline of unchecked checkboxes
			CHECKBOX_BORDER_SELECTED_DEFAULT: '#9360f0', // colours the outline of checked checkboxes
			CONTROL_CONNECTED_BACKGROUND_ACTIVE: '#43b581', // colours the connected button fill while it is held down
			CONTROL_CONNECTED_BACKGROUND_DEFAULT: '#43b581', // colours the fill of active buttons
			CONTROL_CONNECTED_BORDER_ACTIVE: '#43b581', // colours the connected button border while it is held down
			CONTROL_CONNECTED_BORDER_DEFAULT: '#43b581', // colours the outline of active buttons
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_ACTIVE: '#7150eb', // colours the destructive button fill while it is held down
			CONTROL_CRITICAL_PRIMARY_BACKGROUND_DEFAULT: '#2409aa', // colours the fill of destructive buttons
			CONTROL_CRITICAL_PRIMARY_BORDER_ACTIVE: '#7150eb', // colours the destructive button border while it is held down
			CONTROL_CRITICAL_PRIMARY_BORDER_DEFAULT: '#7150eb', // colours the outline of destructive buttons
			CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT: '#080228', // colours the label text of destructive buttons
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_ACTIVE: '#8957ff2e', // colours the held critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BACKGROUND_DEFAULT: '#8957ff1f', // colours the critical secondary button fill
			CONTROL_CRITICAL_SECONDARY_BORDER_ACTIVE: '#8957ff14', // colours the held critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_BORDER_DEFAULT: '#8957ff14', // colours the critical secondary button outline
			CONTROL_CRITICAL_SECONDARY_TEXT_DEFAULT: '#7150eb', // colours the critical secondary button label
			CONTROL_ICON_ONLY_BACKGROUND_ACTIVE: '#8957ff2e', // colours the held icon-only button background
			CONTROL_ICON_ONLY_ICON_DEFAULT: '#8957ff', // colours the icon-only button glyph
			CONTROL_OVERLAY_PRIMARY_BACKGROUND_ACTIVE: '#cbadff', // colours the premium secondary button fill while pressed
			CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT: '#080228', // colours the label text of primary overlay buttons
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#080228cc', // colours the fill of secondary overlay buttons
			CONTROL_PRIMARY_BACKGROUND_ACTIVE: '#8949ff',
			CONTROL_PRIMARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of primary buttons
			CONTROL_PRIMARY_BORDER_ACTIVE: '#8949ff', // outlines the primary button while it is held down
			CONTROL_PRIMARY_BORDER_DEFAULT: '#9360f014', // colours the outline of primary buttons
			CONTROL_SECONDARY_BACKGROUND_ACTIVE: '#9360f0', // colours the secondary button fill while it is held down
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#15013b', // colours the fill of secondary and tertiary buttons
			CONTROL_SECONDARY_BORDER_ACTIVE: '#8957ff14', // colours the secondary button border while it is held down
			CONTROL_SECONDARY_BORDER_DEFAULT: '#9360f014', // colours the outline of secondary and tertiary buttons
			CONTROL_SECONDARY_TEXT_DEFAULT: '#cbadff', // colours the label text of secondary and tertiary buttons
			CUSTOM_STATUS_BUBBLE_BG: '#080228',
			EMBED_BACKGROUND: '#0e0449', // colours V2 container backgrounds
			EMBED_BACKGROUND_ALTERNATE: '#0a0a0c',
			GUILD_FOLDER_BACKGROUND: '#8957ff29',
			ICON_DEFAULT: '#cbadff', // colours the speaker glyph in the server activity indicator
			ICON_FEEDBACK_CRITICAL: '#7150eb', // colours the feedback icon of a critical toast
			ICON_FEEDBACK_INFO: '#5a76a8',
			ICON_FEEDBACK_NOTIFICATION: '#7150eb',
			ICON_FEEDBACK_POSITIVE: '#43b581', // colours the feedback icon of a success toast
			ICON_FEEDBACK_WARNING: '#faa61a',
			ICON_MUTED: '#cbadff', // colours the emoji sheet handle
			ICON_STATUS_DND: '#7150eb',
			ICON_STATUS_IDLE: '#faa61a',
			ICON_STATUS_OFFLINE: '#8957ff',
			ICON_STATUS_ONLINE: '#43b581',
			ICON_STRONG: '#cbadff', // colours the channel-type icon beside the title
			ICON_SUBTLE: '#8957ff', // colours the back and search icons in this header
			ICON_VOICE_CONNECTED: '#43b581', // listening icon at the top right of activity cards
			ICON_VOICE_DISCONNECTED: '#7150eb',
			ICON_VOICE_MUTED: '#7150eb',
			ICON_VOICE_SPEAKING: '#43b581',
			INPUT_BACKGROUND_DEFAULT: '#9360f01a', // fills the Settings search field, password inputs, and...
			INPUT_BORDER_ACTIVE: '#8957ff3d', // colours the outline of a focused text input
			INPUT_BORDER_DEFAULT: '#8957ff52', // outlines the Settings search field, password inputs, and...
			INPUT_BORDER_ERROR_DEFAULT: '#7150eb', // colours the outline of inputs in an error state
			INPUT_ICON_DEFAULT: '#cbadff', // colours the magnifying-glass icon in the Settings search...
			INPUT_PLACEHOLDER_TEXT_DEFAULT: '#8957ff', // colours the placeholder text inside the empty Settings...
			INPUT_TEXT_DEFAULT: '#cbadff',
			INPUT_TEXT_ERROR_DEFAULT: '#cbadff',
			INTERACTIVE_ACCENT_BACKGROUND_DEFAULT: '#8957ff1f',
			INTERACTIVE_BACKGROUND_ACTIVE: '#ffffff14', // colours the selected emoji-category highlight
			INTERACTIVE_BACKGROUND_HOVER: '#ffffff0f',
			INTERACTIVE_BACKGROUND_SELECTED: '#ffffff1a',
			INTERACTIVE_ICON_ACTIVE: '#9360f0',
			INTERACTIVE_ICON_DEFAULT: '#cbadff', // colours the category glyphs and backspace icon
			INTERACTIVE_ICON_HOVER: '#8949ff',
			INTERACTIVE_MUTED: '#8957ff',
			INTERACTIVE_TEXT_ACTIVE: '#9360f0', // colours unread channel icons and unread indicators
			INTERACTIVE_TEXT_DEFAULT: '#cbadff', // colours the Settings close control and row chevrons, and...
			INTERACTIVE_TEXT_HOVER: '#8949ff',
			MENTION_BACKGROUND: '#3344c44d',
			MENTION_FOREGROUND: '#9cfaff', // colours the text inside a rendered mention
			MESSAGE_BACKGROUND_HOVER: '#ffffff0d',
			MESSAGE_HIGHLIGHT_BACKGROUND_DEFAULT: '#080327', // colours the message selected as your reply target
			MESSAGE_HIGHLIGHT_BACKGROUND_HOVER: '#080327',
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#3344c417', // colours the background of messages that mention you,...
			MESSAGE_MENTIONED_BACKGROUND_HOVER: '#3344c433',
			MESSAGES_ITEM_CHANNEL_TEXT_DEFAULT: '#8957ff', // colours conversation names in the Messages list
			MOBILE_ACTIONSHEET_BACKGROUND: '#080228', // colours the Settings hub, Password page header, channel...
			MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT: '#080228', // colours the native message action sheet background
			MOBILE_ALERT_BACKGROUND_DEFAULT: '#080228', // colours the native alert dialog surface
			MOBILE_ANDROID_BUTTON_BACKGROUND_RIPPLE: '#392a83',
			MOBILE_BACKGROUND_SCRIM_OPAQUE: '#000000b2',
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#ffffff1a',
			MOBILE_CHAT_NEW_MESSAGE_BORDER: '#7150eb33', // colours the unread-message divider line
			MOBILE_CHAT_NEW_MESSAGE_TEXT: '#7150eb', // colours the unread-message count label
			MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#080228', // colours the focused message composer background
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#080228ef', // colours the message-composer surface
			MOBILE_CHATINPUT_BORDER_ACTIVE: '#8957ff24', // colours the outline of the focused message composer
			MOBILE_CHATINPUT_BORDER_DEFAULT: '#8957ff24', // colours the thin outline around the composer
			MOBILE_COACHMARK_BACKGROUND_DEFAULT: '#080228',
			MOBILE_COACHMARK_BORDER_DEFAULT: '#080228',
			MOBILE_COMMAND_BAR_BACKGROUND: '#0c0c0e',
			MOBILE_COMMAND_BAR_DIVIDER: '#0f034d',
			MOBILE_COMMAND_CATEGORIES_BACKGROUND: '#0a0a0c', // colours the command picker category bar
			MOBILE_EMBED_BACKGROUND_DEFAULT: '#080228',
			MOBILE_EMOJI_BUTTON_BACKGROUND: '#3344c417', // colours the quick-reaction button backgrounds
			MOBILE_EXPRESSION_PICKER_BACKGROUND_DEFAULT: '#080327', // colours the expression-picker surface behind the emoji grid
			MOBILE_FLOATING_ACCESSORY_BACKGROUND: '#0a0a0c', // colours the command suggestion panel background
			MOBILE_FLOATING_ACCESSORY_BORDER: '#8957ff24', // colours the outline around command suggestions
			MOBILE_FLOATINGBAR_BACKGROUND: '#080228', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_HIGHER: '#080228',
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#0f034d', // colours the profile bar backing when a nameplate is active
			MOBILE_GUILDBAR_ICON_BACKGROUND_DEFAULT: '#360099', // colours unselected server tiles in the rail
			MOBILE_GUILDBAR_ICON_DEFAULT: '#cbadff', // colours the Direct Messages and Favourites rail glyphs
			MOBILE_HEADER_BORDER: '#8957ff24',
			MOBILE_HEADER_ICON_DEFAULT: '#cbadff',
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#080228', // colours the channel bottom inset behind the keyboard area
			MOBILE_KEYBOARD_PANEL_BACKGROUND: '#0a0a0c',
			MOBILE_SEGMENTED_CONTROL_BACKGROUND: '#9360f01a', // colours the background behind the Family Centre tabs
			MOBILE_SEGMENTED_CONTROL_INDICATOR_BACKGROUND: '#080228', // colours the selected tab indicator in Family Centre
			MOBILE_TEXT_HEADING_PRIMARY: '#cbadff', // colours the Settings title and the channel name in the...
			MOBILE_THREAD_EMBED_BACKGROUND: '#8957ff1f',
			MOBILE_TOAST_BACKGROUND_DEFAULT: '#0f034d', // colours the native New channel badge surface
			MOBILE_UNREADBAR_TEXT_DEFAULT: '#9360f0',
			MODAL_BACKGROUND: '#360099',
			MODAL_FOOTER_BACKGROUND: '#360099',
			PANEL_BG: '#080228', // colours the server channel-list panel
			POLLS_NORMAL_IMAGE_BACKGROUND: '#080228',
			POLLS_VICTOR_FILL: '#43b58180',
			PROGRESSBAR_INDICATOR_BACKGROUND: '#9360f0',
			PROGRESSBAR_TRACK_BACKGROUND: '#8957ff2e',
			RADIO_BORDER_DEFAULT: '#cbadff', // colours the outlines of unselected radio controls
			REACTION_BACKGROUND_DEFAULT: '#8957ff2e', // colours the unselected forum reaction fill
			REACTION_BACKGROUND_REACTED_DEFAULT: '#9360f026',
			REACTION_BORDER_DEFAULT: '#8957ff3d', // colours the unselected forum reaction border
			REACTION_BORDER_REACTED_DEFAULT: '#8949ff',
			REACTION_TEXT_ACTIVE: '#9360f0',
			REACTION_TEXT_DEFAULT: '#cbadff',
			REACTION_TEXT_HOVER: '#cbadff',
			REACTION_TEXT_REACTED_DEFAULT: '#9360f0',
			REDESIGN_BUTTON_TERTIARY_BACKGROUND: '#9360f01a', // colours tertiary toolbar button backgrounds
			REDESIGN_BUTTON_TERTIARY_PRESSED_BACKGROUND: '#8957ff33',
			REDESIGN_BUTTON_TERTIARY_TEXT: '#cbadff', // colours tertiary toolbar button icons
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#d8c7ff', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#cbadff', // colours unread channel names in the server list
			REDESIGN_CHAT_INPUT_BACKGROUND: '#080228',
			SHARE_CHAT_INPUT_BACKGROUND: '#9360f01a',
			SLIDER_TRACK_BACKGROUND: '#383940', // colours the unfilled portion of the slider track
			SPINE_DEFAULT: '#9360f0', // colours channel-list thread connectors and the vertical...
			SPOILER_HIDDEN_BACKGROUND: '#3344c433', // colours the cover over hidden spoiler text
			STAGE_CARD_PILL_BG: '#080228',
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#080228', // colours the channel header and status-bar backdrop
			STANDALONE_CHANNEL_HEADER_BORDER: '#ffffff12', // colours the divider below the channel header
			STATUS_DANGER: '#b52258',
			SWITCH_BACKGROUND_DEFAULT: '#8957ff33', // colours the track fill of switches that are off
			SWITCH_BACKGROUND_SELECTED_DEFAULT: '#9360f0', // colours the track fill of switches that are on
			SWITCH_BORDER_DEFAULT: '#8957ff33', // colours the track outline of switches that are off
			SWITCH_BORDER_SELECTED_DEFAULT: '#8957ff33', // colours the track outline of switches that are on
			TAB_BAR_BACKGROUND: '#131c63e5',
			TAB_LABEL_TEXT_DEFAULT: '#cbadff',
			TAB_LABEL_TEXT_FOCUSED: '#9360f0',
			TABLEROW_BACKGROUND_DEFAULT: '#080228', // colours the default plugin-card background and member...
			TABLEROW_BACKGROUND_PRESSED: '#080228',
			TABLEROW_ICON_COLOR_DEFAULT: '#cbadff', // colours the leading icons in Settings rows
			TEXT_BRAND: '#cbadff', // colours the improved update heading and divider
			TEXT_DEFAULT: '#cbadff', // colours the Boost Goal text, count and chevron
			TEXT_FEEDBACK_CRITICAL: '#7150eb', // colours error messages, their icon and required-field...
			TEXT_FEEDBACK_INFO: '#5a76a8',
			TEXT_FEEDBACK_POSITIVE: '#43b581', // colours the added update heading and divider
			TEXT_FEEDBACK_WARNING: '#faa61a', // colours the in progress update heading and divider
			TEXT_LINK: '#9360f0', // colours the Learn more link in the Family Centre...
			TEXT_MUTED: '#c3a9ff', // colours trailing Settings details, the chat composer...
			TEXT_STATUS_DND: '#7150eb',
			TEXT_STATUS_IDLE: '#faa61a',
			TEXT_STATUS_OFFLINE: '#8957ff',
			TEXT_STATUS_ONLINE: '#43b581', // colours the online-status dot beside the member count
			TEXT_STRONG: '#cbadff', // colours primary Settings row labels
			TEXT_SUBTLE: '#c3a9ff', // colours Settings section headings, the chat online...
			TEXT_VOICE_CONNECTED: '#43b581',
			TEXT_VOICE_DISCONNECTED: '#7150eb',
			TEXT_VOICE_SPEAKING: '#43b581',
			USER_PROFILE_ABOUT_ME_HEADING_TEXT: '#cbadff', // section headings on profiles, like "Bio"
			USER_PROFILE_GRADIENT_BACKGROUND: '#080228cc', // your profile (the You page) background when you have no...
			VOICE_CHANNEL_USER_LIMIT_ICON: '#8957ff',
			VOICE_CHANNEL_USER_LIMIT_TEXT: '#8957ff',
		},
	},
	raw: {
		BLACK_500: '#000000b2',
		BLUE_260: '#5a76a8',
		BLUE_300: '#5a76a8',
		BLUE_330: '#5a76a8',
		BLUE_345: '#5a76a8',
		BLUE_360: '#5a76a8',
		BLUE_400: '#5a76a8',
		BLUE_430: '#5a76a8',
		BLUE_460: '#5a76a8',
		BLUE_500: '#5a76a8',
		BLUE_530: '#5a76a8',
		BLUE_560: '#5a76a8',
		BLUE_600: '#5a76a8',
		BLUE_630: '#5a76a8',
		BLUE_660: '#5a76a8',
		BLUE_700: '#5a76a8',
		BRAND_200: '#9360f0',
		BRAND_260: '#9360f0',
		BRAND_300: '#9360f0',
		BRAND_330: '#9360f0',
		BRAND_345: '#9360f0',
		BRAND_360: '#9360f0',
		BRAND_400: '#9360f0',
		BRAND_430: '#9360f0',
		BRAND_460: '#9360f0',
		BRAND_500: '#9360f0',
		BRAND_530: '#9360f0',
		BRAND_560: '#8949ff',
		BRAND_600: '#9360f0',
		BRAND_630: '#9360f0',
		BRAND_660: '#9360f0',
		BRAND_700: '#9360f0',
		BRAND_730: '#cbadff',
		GREEN_260: '#43b581',
		GREEN_300: '#43b581',
		GREEN_330: '#43b581',
		GREEN_345: '#43b581',
		GREEN_360: '#43b581',
		GREEN_400: '#43b581',
		GREEN_430: '#43b581',
		GREEN_460: '#43b581',
		GREEN_500: '#43b581',
		GREEN_530: '#43b581',
		GREEN_560: '#43b581',
		GREEN_600: '#43b581',
		GREEN_630: '#43b581',
		GREEN_660: '#43b581',
		GREEN_700: '#43b581',
		GUILD_BOOSTING_PINK: '#9360f0',
		GUILD_BOOSTING_PURPLE: '#9360f0',
		GUILD_BOOSTING_PURPLE_FOR_GRADIENTS: '#9360f0',
		NEUTRAL_47: '#cbadff',
		NEUTRAL_55: '#cbadff',
		NEUTRAL_64: '#0e0449',
		NEUTRAL_65: '#cbadff',
		NEUTRAL_79: '#0e0449',
		NEUTRAL_96: '#0f034d',
		ORANGE_260: '#faa61a',
		ORANGE_300: '#faa61a',
		ORANGE_330: '#faa61a',
		ORANGE_345: '#faa61a',
		ORANGE_360: '#faa61a',
		ORANGE_400: '#faa61a',
		ORANGE_430: '#faa61a',
		ORANGE_460: '#faa61a',
		ORANGE_500: '#faa61a',
		ORANGE_530: '#faa61a',
		ORANGE_560: '#faa61a',
		ORANGE_600: '#faa61a',
		ORANGE_630: '#faa61a',
		ORANGE_660: '#faa61a',
		ORANGE_700: '#faa61a',
		PLUM_1: '#cbadff',
		PLUM_10: '#8957ff',
		PLUM_11: '#8957ff',
		PLUM_13: '#8957ff',
		PLUM_15: '#9360f0',
		PLUM_16: '#080228',
		PLUM_17: '#080228',
		PLUM_18: '#080228',
		PLUM_19: '#080228',
		PLUM_20: '#080228',
		PLUM_21: '#080228',
		PLUM_22: '#080228',
		PLUM_24: '#080228',
		PLUM_25: '#080228',
		PLUM_3: '#9360f0',
		PLUM_4: '#cbadff',
		PLUM_6: '#cbadff',
		PLUM_9: '#8957ff',
		PRIMARY_100: '#8957ff',
		PRIMARY_200: '#cbadff',
		PRIMARY_300: '#9360f0',
		PRIMARY_330: '#cbadff',
		PRIMARY_360: '#9360f0',
		PRIMARY_400: '#8949ff',
		PRIMARY_460: '#080228',
		PRIMARY_500: '#9360f0',
		PRIMARY_530: '#9360f0',
		PRIMARY_600: '#080228',
		PRIMARY_630: '#080228',
		PRIMARY_645: '#080228',
		PRIMARY_660: '#080228',
		PRIMARY_700: '#0c0c0e',
		PRIMARY_730: '#8957ff',
		PRIMARY_800: '#0f034d',
		RED_260: '#7150eb',
		RED_300: '#7150eb',
		RED_330: '#7150eb',
		RED_345: '#7150eb',
		RED_360: '#7150eb',
		RED_400: '#7150eb',
		RED_430: '#7150eb',
		RED_460: '#7150eb',
		RED_500: '#7150eb',
		RED_530: '#7150eb',
		RED_560: '#7150eb',
		RED_600: '#7150eb',
		RED_630: '#7150eb',
		RED_660: '#7150eb',
		RED_700: '#7150eb',
		ROLE_DEFAULT: '#8957ff',
		WHITE_500: '#cbadff',
		YELLOW_260: '#faa61a',
		YELLOW_300: '#8957ff',
		YELLOW_330: '#faa61a',
		YELLOW_345: '#faa61a',
		YELLOW_360: '#faa61a',
		YELLOW_400: '#faa61a',
		YELLOW_430: '#faa61a',
		YELLOW_460: '#faa61a',
		YELLOW_500: '#faa61a',
		YELLOW_530: '#faa61a',
		YELLOW_560: '#faa61a',
		YELLOW_600: '#faa61a',
		YELLOW_630: '#faa61a',
		YELLOW_660: '#faa61a',
		YELLOW_700: '#faa61a',
	},
}

export default plugin({
	// Registering in preInit means a picked theme is ready before Discord draws anything
	preInit({ themes }) {
		themes.registerGroup('my-themes', {
			name: 'My Themes',
		})

		themes.registerTheme('my-themes', 'aetheris', {
			name: 'Aetheris',
			description: 'A Comfy Dark Purple Theme',
			getColors: () => colors,
		})
	},
	start({ cleanup, plugin: self }) {
		originalTabs = Design.Tabs
		styling = true
		cleanup(insteadJSX(Design.Tabs, ([, props, key], jsx) => jsx(StyledTabs, props, key)))
		cleanup(() => { styling = false; for (const listener of listeners) listener(); itemWrappers.clear() })
		if (self.startedLate) self.requireReload()
	},

})
