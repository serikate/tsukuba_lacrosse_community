import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(1, '名前は必須です'),
  email: z.string().email('有効なメールアドレスを入力してください'),
  generation: z.string().min(1, '期は必須です'),
  position: z.enum(['現役', 'OG'], {
    errorMap: () => ({ message: '現役またはOGを選択してください' })
  }),
})

export const postSchema = z.object({
  content: z.string().min(1, '投稿内容は必須です').max(100, '投稿内容は100文字以内で入力してください'),
  postType: z.enum(['practice', 'game', 'member'], {
    errorMap: () => ({ message: '投稿タイプを選択してください' })
  }),
  imageUrl: z.string().optional(),
  videoUrl: z.string().optional(),
})

export const commentSchema = z.object({
  content: z.string().min(1, 'コメントは必須です').max(100, 'コメントは100文字以内で入力してください'),
})

export const gameSchema = z.object({
  title: z.string().min(1, '試合名は必須です'),
  date: z.date(),
  opponent: z.string().optional(),
  location: z.string().optional(),
  result: z.string().optional(),
  isHome: z.boolean().default(true),
})

export const invitationSchema = z.object({
  email: z.string().email('有効なメールアドレスを入力してください'),
  name: z.string().min(1, '名前は必須です'),
  generation: z.string().min(1, '期は必須です'),
  position: z.enum(['現役', 'OG']),
})

export type UserFormData = z.infer<typeof userSchema>
export type PostFormData = z.infer<typeof postSchema>
export type CommentFormData = z.infer<typeof commentSchema>
export type GameFormData = z.infer<typeof gameSchema>
export type InvitationFormData = z.infer<typeof invitationSchema>
