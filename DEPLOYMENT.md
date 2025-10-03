# Deployment Guide

## Prerequisites

1. **MongoDB Atlas Account**: Create a MongoDB Atlas cluster
2. **Vercel Account**: For deploying the Next.js application
3. **Domain Name** (optional): For custom domain setup

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Configure database access:
   - Create a database user with read/write permissions
   - Add your IP address to the IP whitelist (or allow access from anywhere for development)
4. Get your connection string:
   - Go to "Clusters" → "Connect" → "Connect your application"
   - Copy the connection string and replace placeholders with your credentials

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_here
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Deploy to Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Sign in to your Vercel account
3. Click "New Project"
4. Import your Git repository
5. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Set environment variables in the "Environment Variables" section:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your JWT secret key
   - `NEXT_PUBLIC_APP_URL`: Your deployed URL
7. Click "Deploy"

## Custom Domain (Optional)

1. In your Vercel project, go to "Settings" → "Domains"
2. Add your custom domain
3. Follow the instructions to configure DNS records with your domain registrar

## MongoDB Atlas Network Access

For production deployment, update your MongoDB Atlas network access:
1. Go to "Network Access" in your MongoDB Atlas dashboard
2. Remove the "Allow access from anywhere" rule (0.0.0.0/0)
3. Add Vercel's IP addresses to the whitelist:
   - 128.200.0.0/16
   - 128.201.0.0/16
   - 128.202.0.0/16
   - 128.203.0.0/16
   - 128.204.0.0/16
   - 128.205.0.0/16
   - 128.206.0.0/16
   - 128.207.0.0/16

## Monitoring and Analytics

### Vercel Analytics
Vercel provides built-in analytics for your deployment:
1. Go to your Vercel project dashboard
2. Click on "Analytics" to view performance metrics

### MongoDB Atlas Monitoring
MongoDB Atlas provides monitoring tools:
1. Go to your cluster dashboard
2. View performance metrics, connection logs, and alerts

## Security Considerations

1. **Environment Variables**: Never commit sensitive information to version control
2. **JWT Secret**: Use a strong, random secret for JWT signing
3. **Database Access**: Restrict database access to only necessary IP addresses
4. **HTTPS**: Vercel automatically provides HTTPS for your deployment
5. **CORS**: Configure CORS settings appropriately in your API routes

## Scaling

### Vercel
- Vercel automatically scales your Next.js application
- Serverless functions automatically scale based on demand

### MongoDB Atlas
- Choose an appropriate cluster tier based on your expected load
- Enable auto-scaling for storage and compute resources

## Backup and Recovery

### MongoDB Atlas
1. Enable automated backups in your cluster settings
2. Configure backup schedule and retention policy
3. Test backup restoration procedures

### Application Code
1. Use Git for version control
2. Set up automated backups of your repository
3. Consider using GitHub Actions for CI/CD

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check your MONGODB_URI environment variable
   - Verify MongoDB Atlas network access settings
   - Ensure database user credentials are correct

2. **Authentication Issues**
   - Verify JWT_SECRET is set correctly
   - Check if cookies are being set properly
   - Ensure HTTPS is used in production

3. **Build Failures**
   - Check Vercel build logs for errors
   - Ensure all dependencies are correctly listed in package.json
   - Verify TypeScript compilation errors

### Monitoring Logs

1. **Vercel Logs**
   - View function logs in the Vercel dashboard
   - Use `vercel logs` command for CLI access

2. **MongoDB Atlas Logs**
   - View database logs in the Atlas dashboard
   - Monitor connection logs for issues

## Maintenance

### Regular Tasks

1. **Dependency Updates**
   - Regularly update npm packages
   - Monitor for security vulnerabilities

2. **Database Maintenance**
   - Monitor database performance
   - Optimize indexes as needed
   - Review and update backup policies

3. **Security Audits**
   - Regularly review access controls
   - Update secrets and credentials periodically
   - Monitor for unusual activity

## Support

For issues with deployment:
1. Check the Vercel documentation: [https://vercel.com/docs](https://vercel.com/docs)
2. Check the MongoDB Atlas documentation: [https://docs.atlas.mongodb.com/](https://docs.atlas.mongodb.com/)
3. Review Next.js deployment documentation: [https://nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)